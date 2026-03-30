import { useReducer, useCallback } from "react";
import type {
  UserInfo,
  ImageAttachmentItem,
  WriteKudoFormErrors,
} from "@/types/kudos";

interface WriteKudoState {
  recipient: UserInfo | null;
  title: string;
  content: string;
  hashtags: string[];
  images: ImageAttachmentItem[];
  isAnonymous: boolean;
  nickname: string;
  errors: WriteKudoFormErrors;
  formError: string;
  isSubmitting: boolean;
}

type WriteKudoAction =
  | { type: "SET_RECIPIENT"; payload: UserInfo | null }
  | { type: "SET_TITLE"; payload: string }
  | { type: "SET_CONTENT"; payload: string }
  | { type: "ADD_HASHTAG"; payload: string }
  | { type: "REMOVE_HASHTAG"; payload: string }
  | { type: "ADD_IMAGE"; payload: ImageAttachmentItem }
  | { type: "REMOVE_IMAGE"; payload: number }
  | { type: "TOGGLE_ANONYMOUS" }
  | { type: "SET_NICKNAME"; payload: string }
  | { type: "SET_ERRORS"; payload: WriteKudoFormErrors }
  | { type: "SET_FORM_ERROR"; payload: string }
  | { type: "SET_SUBMITTING"; payload: boolean }
  | { type: "RESET" };

const MAX_HASHTAGS = 5;

const initialState: WriteKudoState = {
  recipient: null,
  title: "",
  content: "",
  hashtags: [],
  images: [],
  isAnonymous: false,
  nickname: "",
  errors: {},
  formError: "",
  isSubmitting: false,
};

function reducer(state: WriteKudoState, action: WriteKudoAction): WriteKudoState {
  switch (action.type) {
    case "SET_RECIPIENT":
      return { ...state, recipient: action.payload };
    case "SET_TITLE":
      return { ...state, title: action.payload };
    case "SET_CONTENT":
      return { ...state, content: action.payload };
    case "ADD_HASHTAG":
      if (state.hashtags.length >= MAX_HASHTAGS) return state;
      return { ...state, hashtags: [...state.hashtags, action.payload] };
    case "REMOVE_HASHTAG":
      return {
        ...state,
        hashtags: state.hashtags.filter((h) => h !== action.payload),
      };
    case "ADD_IMAGE":
      if (state.images.length >= 5) return state;
      return { ...state, images: [...state.images, action.payload] };
    case "REMOVE_IMAGE":
      return {
        ...state,
        images: state.images.filter((_, i) => i !== action.payload),
      };
    case "TOGGLE_ANONYMOUS":
      return { ...state, isAnonymous: !state.isAnonymous, nickname: !state.isAnonymous ? state.nickname : "" };
    case "SET_NICKNAME":
      return { ...state, nickname: action.payload };
    case "SET_ERRORS":
      return { ...state, errors: action.payload };
    case "SET_FORM_ERROR":
      return { ...state, formError: action.payload };
    case "SET_SUBMITTING":
      return { ...state, isSubmitting: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

export function useWriteKudo() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const setRecipient = useCallback((user: UserInfo | null) => {
    dispatch({ type: "SET_RECIPIENT", payload: user });
  }, []);

  const setTitle = useCallback((title: string) => {
    dispatch({ type: "SET_TITLE", payload: title });
  }, []);

  const setContent = useCallback((content: string) => {
    dispatch({ type: "SET_CONTENT", payload: content });
  }, []);

  const addHashtag = useCallback((hashtag: string) => {
    dispatch({ type: "ADD_HASHTAG", payload: hashtag });
  }, []);

  const removeHashtag = useCallback((hashtag: string) => {
    dispatch({ type: "REMOVE_HASHTAG", payload: hashtag });
  }, []);

  const addImage = useCallback((file: File, previewUrl: string) => {
    dispatch({ type: "ADD_IMAGE", payload: { file, previewUrl } });
  }, []);

  const removeImage = useCallback((index: number) => {
    dispatch({ type: "REMOVE_IMAGE", payload: index });
  }, []);

  const toggleAnonymous = useCallback(() => {
    dispatch({ type: "TOGGLE_ANONYMOUS" });
  }, []);

  const setNickname = useCallback((nickname: string) => {
    dispatch({ type: "SET_NICKNAME", payload: nickname });
  }, []);

  const clearFormError = useCallback(() => {
    dispatch({ type: "SET_FORM_ERROR", payload: "" });
  }, []);

  const validate = useCallback((): boolean => {
    const errors: WriteKudoFormErrors = {};

    if (!state.recipient) {
      errors.recipient = "Vui lòng chọn người nhận";
    }
    if (!stripHtml(state.content)) {
      errors.content = "Vui lòng nhập nội dung";
    }
    if (state.hashtags.length === 0) {
      errors.hashtags = "Vui lòng chọn ít nhất 1 hashtag";
    }
    if (state.isAnonymous && !state.nickname.trim()) {
      errors.nickname = "Vui lòng nhập nickname ẩn danh";
    }

    dispatch({ type: "SET_ERRORS", payload: errors });

    const hasErrors = Object.keys(errors).length > 0;
    if (hasErrors) {
      dispatch({
        type: "SET_FORM_ERROR",
        payload: "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!",
      });
    } else {
      dispatch({ type: "SET_FORM_ERROR", payload: "" });
    }

    return !hasErrors;
  }, [state.recipient, state.content, state.hashtags, state.isAnonymous, state.nickname]);

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  const setSubmitting = useCallback((value: boolean) => {
    dispatch({ type: "SET_SUBMITTING", payload: value });
  }, []);

  return {
    state,
    setRecipient,
    setTitle,
    setContent,
    addHashtag,
    removeHashtag,
    addImage,
    removeImage,
    toggleAnonymous,
    setNickname,
    clearFormError,
    validate,
    reset,
    setSubmitting,
  };
}

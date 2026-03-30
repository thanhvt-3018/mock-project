import { renderHook, act } from "@testing-library/react";
import { useWriteKudo } from "../useWriteKudo";
import type { UserInfo } from "@/types/kudos";

const mockUser: UserInfo = {
  id: "u1",
  name: "Nguyễn Văn Anh",
  email: "anh@sun-asterisk.com",
  department: "D4 - Web",
  avatarUrl: "/avatar.png",
  starRating: 3,
};

describe("useWriteKudo", () => {
  it("has all fields empty/null in initial state", () => {
    const { result } = renderHook(() => useWriteKudo());
    expect(result.current.state.recipient).toBeNull();
    expect(result.current.state.title).toBe("");
    expect(result.current.state.content).toBe("");
    expect(result.current.state.hashtags).toEqual([]);
    expect(result.current.state.images).toEqual([]);
    expect(result.current.state.isAnonymous).toBe(false);
    expect(result.current.state.nickname).toBe("");
    expect(result.current.state.errors).toEqual({});
    expect(result.current.state.formError).toBe("");
    expect(result.current.state.isSubmitting).toBe(false);
  });

  it("setRecipient updates recipient", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => result.current.setRecipient(mockUser));
    expect(result.current.state.recipient).toEqual(mockUser);
  });

  it("setTitle updates title", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => result.current.setTitle("Best Mentor"));
    expect(result.current.state.title).toBe("Best Mentor");
  });

  it("setContent updates content", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => result.current.setContent("<p>Thank you!</p>"));
    expect(result.current.state.content).toBe("<p>Thank you!</p>");
  });

  it("addHashtag adds to array", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => result.current.addHashtag("#Dedicated"));
    expect(result.current.state.hashtags).toEqual(["#Dedicated"]);
  });

  it("removeHashtag removes from array", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => result.current.addHashtag("#Dedicated"));
    act(() => result.current.addHashtag("#Inspiring"));
    act(() => result.current.removeHashtag("#Dedicated"));
    expect(result.current.state.hashtags).toEqual(["#Inspiring"]);
  });

  it("addHashtag rejects when 5 already added", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => {
      result.current.addHashtag("#One");
      result.current.addHashtag("#Two");
      result.current.addHashtag("#Three");
      result.current.addHashtag("#Four");
      result.current.addHashtag("#Five");
    });
    act(() => result.current.addHashtag("#Six"));
    expect(result.current.state.hashtags).toHaveLength(5);
  });

  it("addImage adds file with preview URL", () => {
    const { result } = renderHook(() => useWriteKudo());
    const file = new File(["test"], "test.png", { type: "image/png" });
    act(() => result.current.addImage(file, "blob:preview-url"));
    expect(result.current.state.images).toHaveLength(1);
    expect(result.current.state.images[0].file).toBe(file);
    expect(result.current.state.images[0].previewUrl).toBe("blob:preview-url");
  });

  it("removeImage removes by index", () => {
    const { result } = renderHook(() => useWriteKudo());
    const file1 = new File(["a"], "a.png", { type: "image/png" });
    const file2 = new File(["b"], "b.png", { type: "image/png" });
    act(() => {
      result.current.addImage(file1, "blob:url1");
      result.current.addImage(file2, "blob:url2");
    });
    act(() => result.current.removeImage(0));
    expect(result.current.state.images).toHaveLength(1);
    expect(result.current.state.images[0].previewUrl).toBe("blob:url2");
  });

  it("toggleAnonymous flips boolean", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => result.current.toggleAnonymous());
    expect(result.current.state.isAnonymous).toBe(true);
    act(() => result.current.toggleAnonymous());
    expect(result.current.state.isAnonymous).toBe(false);
  });

  it("setNickname updates nickname", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => result.current.setNickname("Doraemon"));
    expect(result.current.state.nickname).toBe("Doraemon");
  });

  it("validate returns errors and formError for empty required fields", () => {
    const { result } = renderHook(() => useWriteKudo());
    let isValid: boolean;
    act(() => {
      isValid = result.current.validate();
    });
    expect(isValid!).toBe(false);
    expect(result.current.state.errors.recipient).toBeDefined();
    expect(result.current.state.errors.content).toBeDefined();
    expect(result.current.state.errors.hashtags).toBeDefined();
    expect(result.current.state.formError).toBe(
      "Bạn cần điền đủ Người nhận, Lời nhắn gửi và Hashtag để gửi Kudos!"
    );
  });

  it("validate returns no errors when all required fields are filled", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => {
      result.current.setRecipient(mockUser);
      result.current.setContent("<p>Thank you so much!</p>");
      result.current.addHashtag("#Dedicated");
    });
    let isValid: boolean;
    act(() => {
      isValid = result.current.validate();
    });
    expect(isValid!).toBe(true);
    expect(result.current.state.errors).toEqual({});
    expect(result.current.state.formError).toBe("");
  });

  it("validate detects empty content even with HTML tags", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => {
      result.current.setRecipient(mockUser);
      result.current.setContent("<p></p>");
      result.current.addHashtag("#Tag");
    });
    let isValid: boolean;
    act(() => {
      isValid = result.current.validate();
    });
    expect(isValid!).toBe(false);
    expect(result.current.state.errors.content).toBeDefined();
  });

  it("validate includes nickname check when isAnonymous and nickname empty", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => {
      result.current.setRecipient(mockUser);
      result.current.setContent("<p>Thanks!</p>");
      result.current.addHashtag("#Tag");
      result.current.toggleAnonymous();
    });
    let isValid: boolean;
    act(() => {
      isValid = result.current.validate();
    });
    expect(isValid!).toBe(false);
    expect(result.current.state.errors.nickname).toBeDefined();
  });

  it("validate passes when anonymous with nickname filled", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => {
      result.current.setRecipient(mockUser);
      result.current.setContent("<p>Thanks!</p>");
      result.current.addHashtag("#Tag");
      result.current.toggleAnonymous();
      result.current.setNickname("Doraemon");
    });
    let isValid: boolean;
    act(() => {
      isValid = result.current.validate();
    });
    expect(isValid!).toBe(true);
  });

  it("reset clears all state including nickname and formError", () => {
    const { result } = renderHook(() => useWriteKudo());
    act(() => {
      result.current.setRecipient(mockUser);
      result.current.setTitle("Title");
      result.current.setContent("<p>Content</p>");
      result.current.addHashtag("#Tag");
      result.current.toggleAnonymous();
      result.current.setNickname("Doraemon");
    });
    act(() => result.current.reset());
    expect(result.current.state.recipient).toBeNull();
    expect(result.current.state.title).toBe("");
    expect(result.current.state.content).toBe("");
    expect(result.current.state.hashtags).toEqual([]);
    expect(result.current.state.images).toEqual([]);
    expect(result.current.state.isAnonymous).toBe(false);
    expect(result.current.state.nickname).toBe("");
    expect(result.current.state.formError).toBe("");
  });
});

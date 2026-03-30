# Items Analysis - Addlink Box

## Screen Context
- Screen Purpose: Dialog box for adding a hyperlink with display text and URL.
- Target User Type: General user (content editor)

---

### Item A: Title (`I1002:12682;1002:12500`)

- hasChildren: false
- Name JP: リンク追加タイトル
- Name Trans: Add Link Title
- Item Type: label
- Item Subtype:
- Button Type:
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action:
- Transition Note:
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Title label displayed at the top of the "Add link" dialog.

Display Elements:
  - Label: Text "Thêm đường dẫn" (Add link)

Function & Logic:
  - Static: Display only; no user interaction.

Candidate QA:

---

### Item B: Text (`I1002:12682;1002:12501`)

- hasChildren: true
- Name JP: テキスト入力グループ
- Name Trans: Text Input Group
- Item Type: text_form
- Item Subtype:
- Button Type:
- Data Type: string
- Format: none
- Required: true
- Min Length: 1
- Max Length: 100
- Default Value:
- User Action: on_click
- Transition Note:
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:
- Condition: Input is empty
  Error: "This field is required."
- Condition: Input contains only whitespace
  Error: "Please enter valid text content."
- Condition: Length exceeds 100 characters
  Error: "Text must not exceed 100 characters."

Description:
Purpose and Context
Container for the "Text" input field where users type the display text for the hyperlink.

Display Elements:
  - Label: Text "Nội dung" (Content)
  - Input box: Text field for entering link display text
  - Children: Label (B.1) and Text box (B.2)

Function & Logic:
  - Input: Type the display text for the hyperlink.
  - Validation: Check length 1-100 characters; reject whitespace-only input.

Candidate QA:
- What is the placeholder text for this field (if any)?
- Should the field auto-trim leading/trailing whitespace on blur?

---

### Item B.1: Title (`I1002:12682;1002:12502`)

- hasChildren: false
- Name JP: テキストラベル
- Name Trans: Text Label
- Item Type: label
- Item Subtype:
- Button Type:
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action:
- Transition Note:
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Label for the "Text" input field in the "Add link" dialog.

Display Elements:
  - Label: Text "Nội dung" (Content)

Function & Logic:
  - Click: Moves focus to the corresponding input field (B.2).

Candidate QA:

---

### Item B.2: Text box (`I1002:12682;1002:12503`)

- hasChildren: false
- Name JP: テキスト入力欄
- Name Trans: Text Input Field
- Item Type: text_form
- Item Subtype:
- Button Type:
- Data Type: string
- Format: none
- Required: true
- Min Length: 1
- Max Length: 100
- Default Value:
- User Action: on_click
- Transition Note:
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:
- Condition: Input is empty
  Error: "This field is required."
- Condition: Input contains only whitespace
  Error: "Please enter valid text content."
- Condition: Length exceeds 100 characters
  Error: "Text must not exceed 100 characters."

Description:
Purpose and Context
Text input field for entering the display text of the hyperlink.

Display Elements:
  - Input box: Single-line text field

Function & Logic:
  - Input: Type display text for the hyperlink.
  - Focus: Shows highlight border when focused.
  - Blur: Validates input length and content.

Candidate QA:
- What is the placeholder text for this field (if any)?
- Should the field auto-trim leading/trailing whitespace on blur?

---

### Item C: Link (`I1002:12682;1002:12652`)

- hasChildren: true
- Name JP: リンク入力グループ
- Name Trans: Link Input Group
- Item Type: text_form
- Item Subtype:
- Button Type:
- Data Type: string
- Format: https://<domain>/<path>
- Required: true
- Min Length: 5
- Max Length: 2048
- Default Value:
- User Action: on_click
- Transition Note:
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:
- Condition: Input is empty
  Error: "This field is required."
- Condition: Input is not a valid URL format (http/https)
  Error: "Please enter a valid URL (e.g. https://example.com)."
- Condition: Length is less than 5 characters
  Error: "URL must be at least 5 characters."
- Condition: Length exceeds 2048 characters
  Error: "URL must not exceed 2048 characters."

Description:
Purpose and Context
Container for the "Link" input field where users enter the URL for the hyperlink.

Display Elements:
  - Label: Text "URL"
  - Input box: Text field for entering URL
  - Children: Label (C.1) and Text box (C.2)

Function & Logic:
  - Input: Type the URL for the hyperlink.
  - Blur: Validates URL format (http/https) and length 5-2048 characters.

Candidate QA:
- Should the URL field auto-prepend "https://" if the user omits the protocol?
- Are relative URLs allowed or only absolute URLs?

---

### Item C.1: Title (`I1002:12682;1002:12653`)

- hasChildren: false
- Name JP: リンクラベル
- Name Trans: Link Label
- Item Type: label
- Item Subtype:
- Button Type:
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action:
- Transition Note:
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Label for the "Link" input field in the "Add link" dialog.

Display Elements:
  - Label: Text "URL"

Function & Logic:
  - Static: Display only; indicates the URL input field purpose.

Candidate QA:

---

### Item C.2: Text box (`I1002:12682;1002:12654`)

- hasChildren: false
- Name JP: リンク入力欄
- Name Trans: Link Input Field
- Item Type: text_form
- Item Subtype:
- Button Type:
- Data Type: string
- Format: https://<domain>/<path>
- Required: true
- Min Length: 5
- Max Length: 2048
- Default Value:
- User Action: on_click
- Transition Note:
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:
- Condition: Input is empty
  Error: "This field is required."
- Condition: Input is not a valid URL format (http/https)
  Error: "Please enter a valid URL (e.g. https://example.com)."
- Condition: Length is less than 5 characters
  Error: "URL must be at least 5 characters."
- Condition: Length exceeds 2048 characters
  Error: "URL must not exceed 2048 characters."

Description:
Purpose and Context
Text input field for entering the URL of the hyperlink.

Display Elements:
  - Input box: Single-line text field

Function & Logic:
  - Input: Type the URL for the hyperlink.
  - Focus: Shows highlight border when focused.
  - Blur: Validates URL format and length.

Candidate QA:
- Should the URL field auto-prepend "https://" if the user omits the protocol?
- Are relative URLs allowed or only absolute URLs?

---

### Item D: Button (`I1002:12682;1002:12543`)

- hasChildren: true
- Name JP: ボタングループ
- Name Trans: Button Group
- Item Type: others
- Item Subtype: button_group
- Button Type:
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action: on_click
- Transition Note:
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Container for the Cancel and Save buttons in the "Add link" dialog.

Display Elements:
  - Button "Hủy" (Cancel): With X icon
  - Button "Lưu" (Save): With link icon
  - Children: Cancel button (D.1) and Save button (D.2)

Function & Logic:
  - Click "Hủy": Closes the dialog without saving.
  - Click "Lưu": Validates all fields; if valid saves the link and closes dialog; if invalid shows error messages.

Candidate QA:
- Is there a loading state on the Save button during submission?
- Is double-click prevention required on the Save button?

---

### Item D.1: Button Huỷ (`I1002:12682;1002:12544`)

- hasChildren: false
- Name JP: キャンセルボタン
- Name Trans: Cancel Button
- Item Type: button
- Item Subtype:
- Button Type: icon_text
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action: on_click
- Transition Note: Closes the Add link dialog without saving
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Cancel button to dismiss the "Add link" dialog without saving changes.

Display Elements:
  - Button: Text "Hủy" (Cancel) with X icon

Function & Logic:
  - Click: Closes the dialog and discards any input changes.
  - State: Always enabled.

Candidate QA:
- Should the Cancel button show a confirmation dialog if the user has unsaved input?

---

### Item D.2: Button Lưu (`I1002:12682;1002:12545`)

- hasChildren: false
- Name JP: 保存ボタン
- Name Trans: Save Button
- Item Type: button
- Item Subtype:
- Button Type: icon_text
- Data Type:
- Format:
- Required: false
- Min Length: -
- Max Length: -
- Default Value:
- User Action: on_click
- Transition Note: Validates and saves the link; closes dialog on success
- Database Table: -
- Database Column: -
- Database Note: -

Validation Note:

Description:
Purpose and Context
Save button to validate and submit the hyperlink data.

Display Elements:
  - Button: Text "Lưu" (Save) with link icon

Function & Logic:
  - Click: Validates Text and URL fields; if both are valid saves the link and closes the dialog; if invalid displays error messages on the respective fields.
  - State: Disabled when required inputs (Text and URL) are empty or invalid. When both Text and URL are valid; the button is clickable and submits the link data.
  - Loading: Shows loading indicator during submission.

Candidate QA:
- Is there a loading state on the Save button during submission?
- Is double-click prevention required?
- What is the error behavior if the server returns an error after submission?

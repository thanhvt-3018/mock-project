# Addlink Box - Specification

## 1. Screen Overview
- **Screen Name:** Addlink Box
- **Purpose:** Dialog/modal for adding a hyperlink with display text and URL
- **User Access:** General user (content editor) who is editing content
- **Navigation:** Opened from a content editor toolbar or context menu action

## 2. UI Elements

### 2.1 Title Label (A)
- **Type:** label
- **Label:** "Thêm đường dẫn" (Add link)
- **Description:** Static title displayed at the top of the dialog. No user interaction.
- **Placeholder:** N/A
- **Default Value:** N/A

### 2.2 Text Input Group (B)
- **Type:** text_form (container)
- **Label:** "Nội dung" (Content)
- **Description:** Container for the Text input field. Contains label (B.1) and input box (B.2).
- **Children:** Text Label (B.1), Text Input Field (B.2)

### 2.3 Text Label (B.1)
- **Type:** label
- **Label:** "Nội dung" (Content)
- **Description:** Label for the Text input field. Click moves focus to input field B.2.

### 2.4 Text Input Field (B.2)
- **Type:** text_form
- **Label:** "Nội dung" (Content)
- **Description:** Single-line text input for entering the display text of the hyperlink. Focus shows highlight border. Blur triggers validation.
- **Placeholder:** Not specified
- **Default Value:** Empty

### 2.5 Link Input Group (C)
- **Type:** text_form (container)
- **Label:** "URL"
- **Description:** Container for the Link/URL input field. Contains label (C.1) and input box (C.2).
- **Children:** Link Label (C.1), Link Input Field (C.2)

### 2.6 Link Label (C.1)
- **Type:** label
- **Label:** "URL"
- **Description:** Static label indicating the URL input field purpose.

### 2.7 Link Input Field (C.2)
- **Type:** text_form
- **Label:** "URL"
- **Description:** Single-line text input for entering the URL of the hyperlink. Focus shows highlight border. Blur triggers URL format validation.
- **Placeholder:** Not specified
- **Default Value:** Empty

### 2.8 Button Group (D)
- **Type:** button_group (container)
- **Description:** Container for Cancel and Save buttons.
- **Children:** Cancel Button (D.1), Save Button (D.2)

### 2.9 Cancel Button (D.1)
- **Type:** button (icon_text)
- **Label:** "Hủy" (Cancel) with X icon
- **Description:** Closes the dialog and discards any input changes. Always enabled.

### 2.10 Save Button (D.2)
- **Type:** button (icon_text)
- **Label:** "Lưu" (Save) with link icon
- **Description:** Validates Text and URL fields; if both are valid saves the link and closes the dialog; if invalid displays error messages on the respective fields. Disabled when required inputs (Text and URL) are empty or invalid. When both Text and URL are valid, the button is clickable and submits the link data. Shows loading indicator during submission.

## 3. Validation Rules

### 3.1 Text Input Field (B.2)
- **Required:** Yes
- **Format:** Free text (string)
- **Min Length:** 1
- **Max Length:** 100
- **Additional Rules:** Input must not contain only whitespace
- **Error Messages:**
  - Empty input: "This field is required."
  - Whitespace only: "Please enter valid text content."
  - Exceeds 100 characters: "Text must not exceed 100 characters."

### 3.2 Link Input Field (C.2)
- **Required:** Yes
- **Format:** Valid URL (http/https)
- **Min Length:** 5
- **Max Length:** 2048
- **Error Messages:**
  - Empty input: "This field is required."
  - Invalid URL format: "Please enter a valid URL (e.g. https://example.com)."
  - Less than 5 characters: "URL must be at least 5 characters."
  - Exceeds 2048 characters: "URL must not exceed 2048 characters."

## 4. User Interactions

### 4.1 Click Cancel Button (D.1)
- **Element:** Cancel Button
- **Trigger:** Click
- **Expected Behavior:** Dialog closes without saving; all input is discarded
- **Navigation:** close_dialog

### 4.2 Click Save Button (D.2)
- **Element:** Save Button
- **Trigger:** Click
- **Expected Behavior:** Validates all fields. If valid, saves the link data and closes the dialog. If invalid, shows error messages on respective fields.
- **Success State:** Link saved, dialog closed
- **Error Handling:** Error messages displayed on invalid fields
- **Navigation:** submit_form

### 4.3 Focus on Text Input (B.2)
- **Element:** Text Input Field
- **Trigger:** Click/Focus
- **Expected Behavior:** Shows highlight border

### 4.4 Blur on Text Input (B.2)
- **Element:** Text Input Field
- **Trigger:** Blur
- **Expected Behavior:** Validates input length and content

### 4.5 Focus on Link Input (C.2)
- **Element:** Link Input Field
- **Trigger:** Click/Focus
- **Expected Behavior:** Shows highlight border

### 4.6 Blur on Link Input (C.2)
- **Element:** Link Input Field
- **Trigger:** Blur
- **Expected Behavior:** Validates URL format and length

### 4.7 Click Text Label (B.1)
- **Element:** Text Label
- **Trigger:** Click
- **Expected Behavior:** Moves focus to Text Input Field (B.2)

## 5. Security Considerations
- No specific security rules defined for this dialog
- Dialog operates within the context of an authenticated content editor session

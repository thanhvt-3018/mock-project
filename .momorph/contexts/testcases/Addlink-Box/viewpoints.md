# Reference Viewpoints - Addlink Box

## Source: Dialog_popup / Check layout/content/action of dialog/popup

### Viewpoint: Dialog Layout
- Position of dialog/popup
- Title: position, text content, style
- Close/OK/Cancel button: position, text content, style
- Icon
- Background

### Viewpoint: Active Button Actions
- Click button Close / OK / Cancel / button [X]
- Double click button Close / OK / Cancel / button [X]
- Click Tab to move to button and click Enter
- Click [ESC] to close popup

### Viewpoint: Inactive Button Actions
- Click inactive button → Nothing happens
- Double click inactive button → Nothing happens

### Viewpoint: Tab Focus Order
- Focus on dialog only, move focus with correct order: left to right, top to bottom

---

## Source: InputBox / String

### Viewpoint: Default Display (Add New)
- Position, Label, Default value: blank, Placeholder value

### Viewpoint: Valid Character Input
- Alphabet and Numeric characters
- Half-width Japanese characters
- Full-width Japanese characters
- Special characters: ~!@#$%^&*()_+{}:"|<>?,./;'\[]-=`
- Unicode characters
- Spaces in value
- SQL injection input
- HTML/Script input
- Redundant spaces (before/after/between)

### Viewpoint: Copy-Paste
- Full-width Japanese character copy-paste

### Viewpoint: Boundary Values
- Min / Min+1
- Max / Max-1

### Viewpoint: Empty/Whitespace Input
- Not input value / multi spaces

### Viewpoint: Over Boundary Values
- Min-1
- Max+1

---

## Source: Links / Links - Normal Operation

### Viewpoint: URL Validation
- Confirm the link after click on the links → Redirect to corresponding URL
- Confirm broken links → Do not have any broken links

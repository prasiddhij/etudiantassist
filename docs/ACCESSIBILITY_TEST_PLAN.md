# Accessibility test plan

## Automated browser checks
Use Playwright with axe-core against the homepage, learning lab, Academic Centre, Engineering Laboratory, Research Centre, Project Studio and Workspace. The checks should run against a local static server, not a file:// URL.

Minimum automated assertions:
- axe-core reports no critical or serious WCAG 2.2 AA violations.
- Every form control has an accessible name.
- Heading levels are hierarchical and each page has one main landmark.
- Links and buttons have discernible names.
- Keyboard focus is visible and follows a logical order.
- Dialogs have an accessible name and keyboard dismissal.
- Colour contrast meets WCAG AA for normal and large text.

## Manual checks
- Complete the learning quiz using only Tab, Shift+Tab, Space and Enter.
- Confirm feedback is announced by a screen reader and focus moves predictably.
- Test at 200% zoom and a 320 CSS-pixel viewport.
- Check light and dark themes, reduced-motion preference and high-contrast settings.
- Verify all PDF links and external research links have meaningful link text.

## Current implementation notes
The learning lab uses a fieldset/legend, native radio inputs, visible focus styles, a live feedback region, a progressbar with value attributes, and a skip link. New engineering, research and project pages use labelled native controls, live result regions and responsive grid layouts. Automated scans do not replace manual assistive-technology review. These are implementation measures, not a substitute for running automated and manual assistive-technology tests.

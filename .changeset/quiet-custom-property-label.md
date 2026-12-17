---
'@emotion/serialize': patch
---

Fixed custom properties whose names end with `label` (e.g. `--custom-property-label`) being treated as labels and having their values appended to the generated class name.

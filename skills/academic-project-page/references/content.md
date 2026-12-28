# Manifest contract

Place UTF-8 JSON in paper.json at the repository root. Start from [the synthetic fixture](example.json) for structure only. Replace all values. Supply plain text, not HTML. Restart the dev server after changes. Omit unused optional keys.

| Key | Contract |
| --- | --- |
| title, abstract | Required nonempty strings from the manuscript. Keep constraints and qualifiers. |
| authors | Required ordered list of objects with name and optional absolute HTTP(S) url. Preserve superscripts in names if supplied. |
| venue, affiliation | Optional plain text. Use affiliation for the supplied institution key, never guess. |
| homeLinks | Optional Home dropdown entries with label, absolute url, optional role and optional local logo. See [link verification](links.md). |
| institutions | Ordered label and optional url pairs, including the manuscript markers. Replaces the plain affiliation line when present. |
| authorNote | Optional note below structured institutions for verified author footnotes. |
| links | List of label and absolute HTTP(S) url objects, e.g. Paper, Code, Data. Verify targets. |
| canonical | Full final page URL including trailing slash. Used for social image resolution. |
| teaser | type is image, compare or video. Provide src and caption. For compare also provide before. |
| samples | List of objects each containing methods with at least two distinct name and src pairs. Order consistently. |
| clips, fps | Two or more name and src pairs and a positive numeric source frame rate. |
| scene | Relative path to a .splat, .ksplat or .ply Gaussian scene. Verify camera and scale. |
| sections | Ordered title and text objects with optional image and required alt if image present. |
| bibtex | Verified citation as a multiline JSON string. Omit when unavailable. |

All media paths start with paper/ relative to public, using case-exact ASCII filenames, digits, dashes, underscores and periods. Images may be PNG, JPEG, WebP, AVIF or GIF. Videos may be MP4 or WebM.

Example fragment for registered images

~~~json
{
  "teaser": {"type":"compare","before":"paper/input.png","src":"paper/output.png","caption":"Same view before and after processing"},
  "samples":[{"methods":[{"name":"Input","src":"paper/input.png"},{"name":"Output","src":"paper/output.png"}]}]
}
~~~

Keep only fields applicable to the manuscript. Unknown keys fail validation to catch typos. Never put private review notes in this file.

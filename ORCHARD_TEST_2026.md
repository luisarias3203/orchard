# Interface Development Test

> **IMPORTANT!**

## Introduction

On the folder you will find a page with two components. Your task will be to bring the hosted design to life in production quality.

When complete, candidates are expected to supply a link to a git repo, as well as a hosted version of the website.

Finally, please understand that the overall direction is vague by design. We want to see what you can do, so aside from some minor restrictions you are free to express yourself.

### Test direction and restrictions

When planning your project, consider the following assumptions.

- Assume all content is coming from a CMS.
- Assume the design is a small part of a wider solution.
- Assume that the page will be publicly availble.
- Do **_not_** use any SPA frameworks to author your code.
- Do **_not_** use tailwind, you can re-create it's principals. We want to see what you can do, not what existing libraries are capable of.
- The project should include some form of compilation or build step (e.g. task runner or compiler).

### Test judgement criteria

All test submissions will be judged on the following criteria.

- Faithfulness to the design.
- Is your code clean and future proof?
- Do your choices make sense for the approach and the criteria?
- Your ability to meet the requirements and the reasoning you make in doing so.
- Are there comments explaining ambiguous areas of the code that are meaningful?
- What does _production quality_ mean to you?

## Requirements

### Layout

- The webpage is expected to be responsive and...
  - contain the appropriate `<meta>` tags
  - work down to a `320px` mobile device
  - work in the latest Chrome/FireFox/Edge versions
- The webpage should adopt relevant WCAG accessibility guidelines
- The webpage should have SEO consideration

### Gallery Block

> For the **Gallery Block**, clicking on an image should open a modal/popup with a larger image in it.

![Gallery Block](https://static.orchard.net.au/fed-test/gallery-block.png "Gallery Block")

### Cards Block

> For the **Cards Block**, capture all link clicks and log the anchor element to the console. Also consider industry/developer standards when defining the link element.

![Cards Block](https://static.orchard.net.au/fed-test/cards-block.png "Cards Block")

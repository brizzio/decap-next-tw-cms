# Next.js on Netlify Platform Starter

[Live Demo](https://nextjs-platform-starter.netlify.app/)

A modern starter based on Next.js 14 (App Router), Tailwind, daisyUI, and [Netlify Core Primitives](https://docs.netlify.com/core/overview/#develop) (Edge Functions, Image CDN, Blob Store).

In this site, Netlify Core Primitives are used both implictly for running Next.js features (e.g. Route Handlers, image optimization via `next/image`, and more) and also explicitly by the user code. 

Implicit usage means you're using any Next.js functionality and everything "just works" when deployed - all the plumbing is done for you. Explicit usage is framework-agnostic and typically provides more features than what Next.js exposes.

## Deploying to Netlify

This site requires [Netlify Next Runtime v5](https://docs.netlify.com/frameworks/next-js/overview/) for full functionality. That version is now being gradually rolled out to all Netlify accounts. 

After deploying via the button below, please visit the **Site Overview** page for your new site to check whether it is already using the v5 runtime. If not, you'll be prompted to opt-in to to v5.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/netlify-templates/next-platform-starter)

## Developing Locally

1. Clone this repository, then run `npm install` in its root directory.

2. For the starter to have full functionality locally (e.g. edge functions, blob store), please ensure you have an up-to-date version of Netlify CLI. Run:

```
npm install netlify-cli@latest -g
```

3. Link your local repository to the deployed Netlify site. This will ensure you're using the same runtime version for both local development and your deployed site.

```
netlify link
```

4. Then, run the Next.js development server via Netlify CLI:

```
netlify dev
```

If your browser doesn't navigate to the site automatically, visit [localhost:8888](http://localhost:8888).

# Design 
https://www.design.com/maker/

https://realfavicongenerator.net/

# Publishing 

If you have multiple React components and JavaScript classes that you want to make available via CDN, you have two main options:

1. Using jsDelivr via GitHub (Simple CDN Approach)
If you only need to make your JavaScript files available via a CDN (without packaging them as an npm package), you can use jsDelivr directly with GitHub.

Steps:
Push your project to a public GitHub repository.
Get the jsDelivr URL for your files:
The URL format follows:
php-template
https://cdn.jsdelivr.net/gh/<username>/<repository>@<branch>/<path_to_file>
Example:
js

<script src="https://cdn.jsdelivr.net/gh/your-username/your-repo@main/classes/MyClass.js"></script>
Pros:
✅ No need to publish to npm.
✅ Fast and simple.

Cons:
❌ You can't use import/export easily because ES Modules are not supported in traditional <script> tags.
❌ If your project grows, maintaining multiple CDN links can be messy.

2. Publishing as an NPM Package (Better for React & JS Modules)
If you want to make your React components and JavaScript classes reusable via import statements (instead of just a raw CDN link), it's better to publish your project as an npm package and then serve it via jsDelivr or unpkg.

Steps to Publish as an NPM Package
Initialize an npm package:
sh

npm init -y
Set up your files:
Organize your components/ and classes/ in your project.
Export them in an index.js file:
js

export { default as MyComponent } from "./components/MyComponent";
export { default as MyClass } from "./classes/MyClass";
Ensure your package is properly configured:
Update package.json:
json

{
  "name": "your-package-name",
  "version": "1.0.0",
  "main": "index.js",
  "module": "index.js",
  "files": ["components", "classes", "index.js"],
  "dependencies": {},
  "peerDependencies": { "react": "^18.0.0" }
}
Publish to NPM (if you haven't published before, login first with npm login)
sh

npm publish --access public
Use jsDelivr or unpkg to serve your package as a CDN:
Example CDN import for ES Modules:
js

import { MyComponent, MyClass } from "https://cdn.jsdelivr.net/npm/your-package-name@latest/index.js";
Example NPM import (recommended for React projects):
js

import { MyComponent, MyClass } from "your-package-name";

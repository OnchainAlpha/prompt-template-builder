# Prompt template builder

**[Try the live demo →](https://onchainalpha.github.io/prompt-template-builder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Build reusable prompts with double-brace variables. A single input fills every occurrence of the same name. The preview updates as you type, with missing variables flagged before copying.

![A partner brief template beside the completed prompt with named fields filled in.](preview.png)

## Try it in your browser

Open **Draft review**. The template includes `{{draft}}` but the example leaves the value blank. Add a sentence and the copy button becomes available. The **Partner brief** example shows how one variable can fill two positions. Text inside a value stays literal, even if it contains another placeholder.

Variables start with a letter and may include digits and underscores. Each name gets a single field. Blank values remain visible. No prompt is sent to a model.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { renderTemplate } = require("./model.js");
const result = renderTemplate("Explain {{topic}} to {{team}}", { topic: "retention" });
console.log(result.missing); // ["team"]
```

[Download the demo](https://github.com/OnchainAlpha/prompt-template-builder/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20prompt-template-builder) to request access. Mention `prompt-template-builder` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)

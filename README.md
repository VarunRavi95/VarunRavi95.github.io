# Varun Ravi · AI/ML Portfolio

A static portfolio for GitHub Pages featuring public AI/ML projects, their technical approaches, and links to source code.

- [Multilingual invoice extraction](https://github.com/VarunRavi95/Unlimited-OCR)
- [AgentCore travel planner](https://github.com/VarunRavi95/AgentCore-Travel-Planner-PoC)
- [Demand forecasting as an MCP tool](https://github.com/VarunRavi95/ML-Model-as-a-Tool)
- [Compact Transformer for Indic translation](https://github.com/VarunRavi95/Compact-Transformer---From-Scratch)
- [Explainable sentiment analysis](https://github.com/VarunRavi95/Explainable-Sentiment-Analysis-using-Automatically-Generated-Counterfactuals-and-Shapley-Values)

## Preview locally

From the repository root, serve the files and open `http://localhost:3000/`.

```sh
python -m http.server 3000 --bind localhost
```

The homepage uses plain HTML and CSS. Edit `index.html` to update the projects and `portfolio.css` to change the layout.

## Run the 2024 listing recommender

Follow the setup instructions at `http://localhost:3000/recommender/`. The local search uses the existing Flask API in `app.py` and the checked-in listing embeddings. The React client is in `my-react-app/`.

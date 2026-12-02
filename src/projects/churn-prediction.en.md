---
title: Churnscope
tagline: Churn prediction and retention decisions driven by net gain
summary: Load a customer base; Churnscope gives each customer a probability of leaving, explains why, and helps decide who to contact based on a customer's value and the cost of a retention action.
order: 3
featured: true
cover: /images/projects/churn-prediction/cover.png
stack: [Python, FastAPI, scikit-learn, Random Forest, Pandas, Web dashboard]
results:
  - { value: "0.842", label: "ROC-AUC on 1,409 customers never seen in training (95% CI: 0.824–0.861)" }
  - { value: "0.644", label: "PR-AUC (random: 0.265; 95% CI: 0.589–0.692)" }
  - { value: "7,043", label: "customers in the Telco (IBM) dataset, 26.5% churn, 19 variables" }
  - { value: "3", label: "models compared, calibrated Random Forest kept" }
gallery:
  - { src: /images/projects/churn-prediction/screen-1.png, caption: "Model performance and operating point. The threshold is adjustable: placed at 86% for this capture (hence a low recall); the “Revenir au seuil optimal” (back to optimal threshold) button recomputes the best net gain" }
  - { src: /images/projects/churn-prediction/screen-2.png, caption: "Predict a customer: form generated from the model's variables (empty fields = typical value)" }
  - { src: /images/projects/churn-prediction/screen-3.png, caption: "Customer portfolio: import a CSV or Excel file to score a whole base" }
links: []
---

## The problem

Keeping a customer usually costs much less than winning a new one. But to retain a customer, you first need to know **who** is going to leave, **before** they leave, and decide who is worth a retention action: calling everyone costs more than it brings in.

## What Churnscope does

- **Model performance**: ROC-AUC and PR-AUC with confidence intervals, confusion matrix, ROC and precision-recall curves, calibration, feature importance, comparison of three models.
- **Operating point**: you set the value of a retained customer, the cost of a retention action and its success rate; the threshold is recomputed to **maximise net gain**, instead of an arbitrary 0.5.
- **Customer portfolio**: drop a CSV or Excel file and each customer gets a probability of leaving. You get risk by segment, a sortable table, customer-by-customer explanations and an export.
- **Predict a customer**: a form generated from the model's variables.
- **Data & training**: any CSV, with automatic target detection and automatic unchecking of identifiers, constant or free-text columns, and columns whose name already hints at the outcome. Training runs in the background with a progress bar.

## A lesson in rigour

My first version of this project showed 99.8% precision and a ROC-AUC of 0.99999: too good to be true. Digging in, I found a near-deterministic synthetic dataset, a customer ID used as a variable (data leakage), an API expecting 6 fields while the model used 23, and an evaluation done on the training data. I rebuilt everything from scratch: real dataset, evaluation on customers never seen, calibration, a threshold justified by net gain, data import.

The app also shows a "suspicious result" warning when a score is too perfect: my old synthetic dataset, kept as an example, gives 1.000 and triggers the alert. It does not represent real performance.

## Results

On the **Telco (IBM, real)** dataset: 7,043 customers, 26.5% churn, 19 variables, calibrated Random Forest (isotonic), evaluated on **1,409 customers held out from training**.

| Metric | Value |
| --- | --- |
| ROC-AUC | 0.842 (95% CI: 0.824–0.861) |
| PR-AUC | 0.644 (95% CI: 0.589–0.692; random: 0.265) |

A ROC-AUC around 0.84 is what you expect from a real churn problem: it is precisely because it isn't "perfect" that the result is credible.

## Limits

- The app has no authentication: it must not receive real customer data as is.
- It is not deployed online; it runs locally (7 automated tests pass).
- The economic parameters of the operating point (customer value, action cost) must be validated with the business.

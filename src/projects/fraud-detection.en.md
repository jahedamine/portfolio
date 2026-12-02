---
title: FraudLens
tagline: End-to-end fraud detection platform, honestly evaluated
summary: Load a CSV of labelled transactions; FraudLens trains and evaluates a leak-free model, then scores transactions and explains each decision. FastAPI API and dashboard included.
order: 2
featured: true
cover: /images/projects/fraud-detection/cover.png
stack: [Python, FastAPI, scikit-learn, XGBoost, SHAP, Pandas, Docker, Web dashboard]
results:
  - { value: "0.793", label: "PR-AUC on a chronological test set of 75 frauds (95% CI: 0.71–0.87; random: 0.001)" }
  - { value: "0.983", label: "ROC-AUC (logistic regression)" }
  - { value: "65.3%", label: "of frauds caught at the cost-optimal threshold: 49 out of 75" }
  - { value: "90.7%", label: "precision, i.e. 0.9 alerts per 1,000 transactions" }
  - { value: "39%", label: "of fraud losses avoided (review cost set at 25 per alert)" }
gallery:
  - { src: /images/projects/fraud-detection/screen-1.png, caption: "Dashboard: performance on a test set the model has never seen, and a threshold slider to visualise the trade-off between frauds caught and false alarms" }
  - { src: /images/projects/fraud-detection/screen-2.png, caption: "Scoring a transaction: fraud probability and the reasons behind the decision" }
  - { src: /images/projects/fraud-detection/screen-3.png, caption: "Data & models: loading a dataset and comparing models" }
  - { src: /images/projects/fraud-detection/screen-4.png, caption: "Batch scoring: a file of transactions scored in one go" }
links: []
---

## The problem

Fraud is rare but costly: in the public Kaggle credit card dataset (`creditcard.csv`), only 0.17% of transactions are fraudulent. A model that always answers "legitimate" would score 99.8% accuracy… and be completely useless. Other difficulties: costs are asymmetric (missing a fraud costs its amount, a false alarm costs analyst time and customer annoyance) and, in production, you predict the future from the past.

## What I built

**FraudLens** is a complete system, not a notebook: you load a CSV of labelled transactions, the platform trains and evaluates a model **without data leakage**, then scores transactions with **the reasons behind each decision**. Everything goes through a FastAPI API (`/api/predict`, `/api/score-batch`) and a dashboard. The focus is on honest evaluation: chronological split, PR-AUC with a confidence interval, and a decision threshold based on business cost.

## The pipeline

1. **Automatic column detection**: target, date, customer, amount.
2. **Features**: raw columns, hour and day, log of the amount. With a customer ID and a date, behavioural features are added (transactions in the last hour and 24 hours, amount relative to the customer's average, time since the last transaction, first use of a country or device). They only use the past, and a unit test checks it.
3. **Chronological 60/20/20 split**: train on the past, validate in the middle, test on the future, never touched before the final report.
4. **Two models** compared: logistic regression (baseline) and XGBoost. The best on validation is kept.
5. **Calibration** (Platt) so scores read as probabilities.
6. **Decision threshold** that minimises "missed fraud amounts + cost per alert", computed on validation.
7. **Explanations**: each variable's contribution to the score (exact SHAP for XGBoost), so you can say why a transaction is blocked.
8. **Service**: API, dashboard, single and batch scoring.

## The choices that matter

- **PR-AUC** rather than accuracy or ROC-AUC: it measures what matters when fraud is rare.
- **No SMOTE**: oversampling distorts probabilities and leaks easily; I use class weights.
- **Chronological split**: a random split inflates scores because the model sees the future. That's why my numbers are lower than many notebooks'.
- **Same code for training and production**: no gap between the two.
- **Guardrails shown in the dashboard**: leak detector (a single variable with AUC > 0.97), minimum number of frauds per dataset, excluded columns.

## Results

| Dataset | PR-AUC | Other |
| --- | --- | --- |
| Kaggle `creditcard.csv` (real, chronological test, 75 frauds) | 0.793 (95% CI: 0.71–0.87) | ROC-AUC 0.983 |

- Logistic regression and XGBoost tie (0.793 vs 0.792). Explanation: variables V1 to V28 are PCA components, almost linear: a simple model is competitive, and it is the one kept.
- The test set only has 75 frauds, hence the confidence interval shown everywhere.
- The 65% recall comes from the review cost being set at 25, while the frauds in this dataset are often small amounts. The threshold slider shows the trade-off rather than a single number.
- Synthetic demo data is provided to try the interface; it does not represent real performance.

## A mistake caught by cross-checking metrics

Comparing two screens, I noticed the model's PR-AUC (0.737) didn't match the comparison table's (0.793). The cause: I was clipping probabilities before calibration, which created tied scores and distorted the ranking. I fixed it by working on raw log-odds and added a regression test. The lesson: always cross-check your metrics against each other.

## Limits and next steps

- **Monitoring**: tracking data drift, and performance once labels arrive late (chargebacks arrive weeks later).
- **Production**: authentication, model version tracking (MLflow), customer history in fast storage (Redis) for real time. The API is containerised (Dockerfile provided).
- **Batch scoring**: customer history is computed from the uploaded file only.
- **Threshold**: it depends on cost assumptions, to be validated with the business.
- FraudLens' interface is in English.

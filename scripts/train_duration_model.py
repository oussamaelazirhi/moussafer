
import os
import json
import joblib
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor
from sklearn.dummy import DummyRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# 1. Chargement
DATA_PATH = "data/raw/hvfhv_january_sample.csv"
df = pd.read_csv(DATA_PATH)

# 2. Préparation
df["request_datetime"] = pd.to_datetime(df["request_datetime"])

df = df[df["trip_time"] > 0].copy()
df = df[df["trip_time"] <= 7200].copy()

df["request_hour"] = df["request_datetime"].dt.hour
df["request_day"] = df["request_datetime"].dt.day_of_week

# 3. Variables disponibles au moment de la demande
features = [
    "request_hour",
    "request_day",
    "pulocationid",
    "dolocationid",
    "hvfhs_license_num",
    "shared_request_flag"
]

target = "trip_time"

# 4. Séparation chronologique
test_date = df["request_datetime"].dt.date.max()

train = df[df["request_datetime"].dt.date < test_date]
test = df[df["request_datetime"].dt.date == test_date]

X_train = train[features]
y_train = train[target]

X_test = test[features]
y_test = test[target]

print("Données d'entraînement :", len(train))
print("Données de test :", len(test))
print("Date de test :", test_date)

# 5. Encodage des variables catégorielles
preprocessor = ColumnTransformer([
    ("categorical", OneHotEncoder(handle_unknown="ignore"),
     features)
])

# 6. Modèle de référence
baseline = DummyRegressor(strategy="median")
baseline.fit(X_train, y_train)
baseline_predictions = baseline.predict(X_test)

# 7. Random Forest
model = Pipeline([
    ("preprocessor", preprocessor),
    ("regressor", RandomForestRegressor(
        n_estimators=100,
        max_depth=18,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1
    ))
])

model.fit(X_train, y_train)
predictions = model.predict(X_test)

# 8. Évaluation
def evaluate(name, actual, predicted):
    mae = mean_absolute_error(actual, predicted)
    rmse = mean_squared_error(actual, predicted) ** 0.5
    r2 = r2_score(actual, predicted)

    print(f"\n--- {name} ---")
    print(f"MAE  : {mae:.2f} secondes ({mae / 60:.2f} minutes)")
    print(f"RMSE : {rmse:.2f} secondes")
    print(f"R²   : {r2:.4f}")

    return {"MAE": mae, "RMSE": rmse, "R2": r2}

baseline_metrics = evaluate("BASELINE", y_test, baseline_predictions)
model_metrics = evaluate("RANDOM FOREST", y_test, predictions)

# 9. Sauvegarde
os.makedirs("models", exist_ok=True)

joblib.dump(model, "models/duration_model.joblib")

with open("models/duration_metrics.json", "w") as f:
    json.dump({
        "baseline": baseline_metrics,
        "random_forest": model_metrics,
        "train_rows": len(train),
        "test_rows": len(test),
        "test_date": str(test_date)
    }, f, indent=4)

print("\nModèle sauvegardé dans models/duration_model.joblib")
print("Métriques sauvegardées dans models/duration_metrics.json")

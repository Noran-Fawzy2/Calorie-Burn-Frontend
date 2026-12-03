import { useState } from "react";
import { Activity, ArrowRight, Flame } from "lucide-react";
import { predict } from "../../services/api";

const inputStyle =
  "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-3 text-sm placeholder-gray-400 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

const fields = [
  { name: "age", label: "Age (years)", placeholder: "e.g. 28" },
  { name: "gender", label: "Gender" },
  { name: "weight", label: "Weight (kg)", placeholder: "e.g. 70" },
  { name: "height", label: "Height (cm)", placeholder: "e.g. 175" },
  { name: "duration", label: "Workout Duration (minutes)", placeholder: "e.g. 30" },
  { name: "heart_rate", label: "Heart Rate (bpm)", placeholder: "e.g. 120" },
  { name: "body_temp", label: "Body Temperature (°C)", placeholder: "e.g. 37.0", wide: true },
];

const emptyForm = {
  age: "",
  gender: "",
  weight: "",
  height: "",
  duration: "",
  heart_rate: "",
  body_temp: "",
};

export default function Home() {
  const [form, setForm] = useState(emptyForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const data = {};
    for (const key in form) {
      data[key] = key === "gender" ? form[key] : Number(form[key]);
    }

    try {
      const res = await predict(data);
      setResult(res.predicted_calories);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 pt-12 pb-16">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-light px-3 py-1.5 text-xs text-brand-dark">
          <Activity size={14} />
          A smarter way to understand your workout
        </span>
        <h1 className="mt-5 text-3xl sm:text-5xl font-bold">
          Predict Your Calories Burned
        </h1>
        <p className="mt-4 text-gray-500 max-w-lg mx-auto">
          Discover how many calories you burn during your workout using the
          power of Machine Learning.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm"
      >
        <h2 className="text-xl font-semibold">Enter Your Workout Details</h2>
        <p className="mt-1 text-sm text-gray-500">
          A few details for a more personal estimate.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {fields.map((f) => (
            <div key={f.name} className={f.wide ? "sm:col-span-2" : ""}>
              <label className="block mb-2 text-sm font-medium">{f.label}</label>

              {f.name === "gender" ? (
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  required
                  className={`${inputStyle} ${form.gender === "" ? "text-gray-400" : ""}`}
                >
                  <option value="" disabled>Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              ) : (
                <input
                  type="number"
                  step="any"
                  name={f.name}
                  value={form[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  required
                  className={inputStyle}
                />
              )}
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full flex items-center justify-center gap-2 rounded-lg bg-brand py-3.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Predicting..." : "Predict Calories"}
          {!loading && <ArrowRight size={16} />}
        </button>

        <p className="mt-4 text-center text-xs text-gray-500">
          Your details are only used to calculate your estimate.
        </p>

        {error && (
          <p className="mt-3 text-center text-sm text-red-600">{error}</p>
        )}
      </form>

      <div className="mt-6 rounded-3xl border border-green-100 bg-brand-light p-6 sm:p-8">
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-semibold text-brand-dark">
            Your Predicted Calories
          </h2>
          {result === null && (
            <span className="rounded-md bg-white px-2.5 py-1 text-xs">Example</span>
          )}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex items-end gap-2 text-brand-dark">
            <Flame size={26} className="mb-2" />
            <span className="text-5xl font-bold">
              {result === null ? "245.6" : Number(result).toFixed(1)}
            </span>
            <span className="mb-1.5 text-lg">kcal</span>
          </div>
          <p className="text-sm text-brand-dark">
            Estimated calories burned during your workout.
          </p>
        </div>

        <hr className="my-5 border-green-200" />

        <p className="text-sm text-brand-dark">
          {result === null
            ? "Enter your workout details and click Predict to see your estimate."
            : "This is only an estimate, not a medical measurement."}
        </p>
      </div>
    </main>
  );
}
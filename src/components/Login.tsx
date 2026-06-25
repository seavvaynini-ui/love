// src/components/Login.tsx
import { useState } from "react";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail 
} from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (isLoginMode) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        setMessage("✅ បង្កើតគណនីជោគជ័យ! សូមចូលគណនី។");
      }
    } catch (error: any) {
      setMessage("❌ កំហុស: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!email) {
      setMessage("សូមបញ្ចូលអ៊ីម៉ែលសិន");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("✅ ផ្ញើ Email Reset Password រួចរាល់!");
    } catch (error: any) {
      setMessage("❌ កំហុស: " + error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-600 rounded-2xl mx-auto flex items-center justify-center text-white text-4xl mb-4">
            ល
          </div>
          <h1 className="text-3xl font-bold">លេខា អេឡិចត្រូនិក</h1>
          <p className="text-gray-500 mt-2">ប្រព័ន្ធគ្រប់គ្រងវត្តមាន</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            placeholder="អ៊ីម៉ែល"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-green-500"
            required
          />
          <input
            type="password"
            placeholder="លេខសម្ងាត់"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-green-500"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-semibold text-lg disabled:opacity-70"
          >
            {loading ? "កំពុងដំណើរការ..." : isLoginMode ? "ចូលប្រព័ន្ធ" : "បង្កើតគណនី"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsLoginMode(!isLoginMode)}
            className="text-green-600 hover:underline"
          >
            {isLoginMode ? "បង្កើតគណនីថ្មី" : "មានគណនីរួចហើយ? ចូល"}
          </button>
          
          {isLoginMode && (
            <button 
              onClick={handleResetPassword}
              className="block mx-auto mt-3 text-sm text-gray-500 hover:text-gray-700"
            >
              ភ្លេចលេខសម្ងាត់?
            </button>
          )}
        </div>

        {message && (
          <p className="mt-6 text-center text-sm p-3 rounded-2xl bg-gray-100">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
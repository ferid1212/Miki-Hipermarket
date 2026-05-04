import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const Login = () => {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const redirectPath = (location.state as { from?: string } | null)?.from ?? "/";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === "register") {
      if (password !== confirmPassword) {
        setError("Şifrələr eyni olmalıdır.");
        return;
      }
      const result = register(email, password);
      if (!result.ok) {
        setError(result.message ?? "Qeydiyyat alınmadı.");
        return;
      }
      toast.success("Qeydiyyat uğurludur. İndi daxil ola bilərsiniz.");
      setMode("login");
      setPassword("");
      setConfirmPassword("");
      setError("");
      return;
    }
    const ok = login(email, password);
    if (!ok) {
      setError("E-poçt və ya şifrə yanlışdır.");
      return;
    }
    navigate(redirectPath, { replace: true });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-card">
        <h1 className="font-display font-extrabold text-2xl mb-1">Login ol</h1>
        <p className="text-sm text-muted-foreground mb-4">Hesabınıza daxil olun və ya yeni hesab yaradın.</p>
        <div className="grid grid-cols-2 gap-2 mb-5">
          <button type="button" onClick={() => { setMode("login"); setError(""); }} className={`h-10 rounded-xl text-sm font-semibold transition-smooth ${mode === "login" ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-muted"}`}>
            Daxil ol
          </button>
          <button type="button" onClick={() => { setMode("register"); setError(""); }} className={`h-10 rounded-xl text-sm font-semibold transition-smooth ${mode === "register" ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-muted"}`}>
            Qeydiyyat
          </button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-poçt"
            className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Şifrə"
            className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          {mode === "register" && (
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Şifrəni təkrar et"
              className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          )}
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button type="submit" className="w-full gradient-green text-primary-foreground py-3 rounded-xl font-bold">
            {mode === "login" ? "Daxil ol" : "Qeydiyyatdan keç"}
          </button>
        </form>
        <Link to="/" className="mt-4 inline-block text-sm text-primary hover:text-accent transition-smooth">
          Ana səhifəyə qayıt
        </Link>
      </div>
    </div>
  );
};

export default Login;

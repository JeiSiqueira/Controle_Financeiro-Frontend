import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import AuthLayout from "../components/AuthLayout";

export default function EsqueciSenha() {
    const [email, setEmail] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [enviado, setEnviado] = useState(false);
    const [carregando, setCarregando] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        setMensagem("");

        if (!email.trim()) {
            setMensagem("Informe o e-mail cadastrado.");
            return;
        }

        try {
            setCarregando(true);

            const response = await api.post("/Auth/esqueci-senha", {
                email: email.trim(),
            });

            setEnviado(true);
            setMensagem(response.data.message);

        } catch (error: any) {
            setMensagem(
                error.response?.data?.message ||
                "Não foi possível enviar o e-mail agora. Tente novamente."
            );
        } finally {
            setCarregando(false);
        }
    }

    return (
        <AuthLayout>

            <div className="login-header">

                <span className="welcome-label">
                    RECUPERAR ACESSO
                </span>

                <h2>
                    Esqueceu sua senha?
                </h2>

                <p>
                    Informe o e-mail da sua conta e enviaremos um link
                    para você criar uma nova senha.
                </p>

            </div>

            {!enviado && (
                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label htmlFor="email">
                            E-mail
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Digite seu e-mail"
                            autoComplete="email"
                            value={email}
                            onChange={(event) =>
                                setEmail(event.target.value)
                            }
                        />

                    </div>

                    <button
                        className="login-button"
                        type="submit"
                        disabled={carregando}
                    >
                        {carregando
                            ? "Enviando..."
                            : "Enviar link"}
                    </button>

                </form>
            )}

            {mensagem && (
                <p
                    className={
                        enviado
                            ? "login-message success"
                            : "login-message"
                    }
                >
                    {mensagem}
                </p>
            )}

            {enviado && (
                <p className="auth-hint">
                    Não recebeu? Confira a caixa de spam. O link vale por 30 minutos.
                </p>
            )}

            <div className="register-section">

                <span>
                    Lembrou a senha?
                </span>

                <button
                    type="button"
                    onClick={() => navigate("/login")}
                >
                    Voltar para o login
                </button>

            </div>

        </AuthLayout>
    );
}

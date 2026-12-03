import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";
import AuthLayout from "../components/AuthLayout";

export default function RedefinirSenha() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token") ?? "";

    const [novaSenha, setNovaSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [concluido, setConcluido] = useState(false);
    const [carregando, setCarregando] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();

        setMensagem("");

        if (!novaSenha || !confirmarSenha) {
            setMensagem("Preencha os dois campos de senha.");
            return;
        }

        if (novaSenha.length < 6) {
            setMensagem("A senha deve ter pelo menos 6 caracteres.");
            return;
        }

        if (novaSenha !== confirmarSenha) {
            setMensagem("As senhas não coincidem.");
            return;
        }

        try {
            setCarregando(true);

            const response = await api.post("/Auth/redefinir-senha", {
                token,
                novaSenha,
            });

            setConcluido(true);
            setMensagem(response.data.message);

        } catch (error: any) {
            setMensagem(
                error.response?.data?.message ||
                "Não foi possível redefinir a senha. Tente novamente."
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
                    Crie uma nova senha
                </h2>

                <p>
                    Escolha uma senha com pelo menos 6 caracteres.
                </p>

            </div>

            {!token && (
                <p className="login-message">
                    Link inválido. Solicite uma nova redefinição de senha.
                </p>
            )}

            {token && !concluido && (
                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label htmlFor="novaSenha">
                            Nova senha
                        </label>

                        <input
                            id="novaSenha"
                            type="password"
                            placeholder="Digite a nova senha"
                            autoComplete="new-password"
                            value={novaSenha}
                            onChange={(event) =>
                                setNovaSenha(event.target.value)
                            }
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="confirmarSenha">
                            Confirmar nova senha
                        </label>

                        <input
                            id="confirmarSenha"
                            type="password"
                            placeholder="Repita a nova senha"
                            autoComplete="new-password"
                            value={confirmarSenha}
                            onChange={(event) =>
                                setConfirmarSenha(event.target.value)
                            }
                        />

                    </div>

                    <button
                        className="login-button"
                        type="submit"
                        disabled={carregando}
                    >
                        {carregando
                            ? "Salvando..."
                            : "Salvar nova senha"}
                    </button>

                </form>
            )}

            {token && mensagem && (
                <p
                    className={
                        concluido
                            ? "login-message success"
                            : "login-message"
                    }
                >
                    {mensagem}
                </p>
            )}

            {concluido && (
                <button
                    className="login-button auth-next-button"
                    type="button"
                    onClick={() => navigate("/login")}
                >
                    Ir para o login
                </button>
            )}

            <div className="register-section">

                <span>
                    Link expirado?
                </span>

                <button
                    type="button"
                    onClick={() => navigate("/esqueci-senha")}
                >
                    Pedir um novo link
                </button>

            </div>

        </AuthLayout>
    );
}

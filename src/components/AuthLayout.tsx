import type { ReactNode } from "react";
import "../pages/Login.css";

// Layout das telas de acesso (login, esqueci a senha, redefinir senha):
// painel ilustrativo à esquerda e o formulário à direita.
export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <main className="login-page">

            <section className="login-visual">

                <div className="visual-content">

                    <div className="brand">

                        <div className="brand-icon">
                            $
                        </div>

                        <span>
                            Controle Financeiro
                        </span>

                    </div>

                    <div className="visual-text">

                        <h1>
                            Organize suas finanças.
                        </h1>

                        <p>
                            Tenha mais controle sobre suas receitas,
                            despesas e objetivos financeiros.
                        </p>

                    </div>

                    <div className="finance-card">

                        <div className="finance-card-header">

                            <span>
                                Saldo disponível
                            </span>

                            <span>
                                •••
                            </span>

                        </div>

                        <strong>
                            R$ 4.850,00
                        </strong>

                        <div className="finance-bars">

                            <div className="bar bar-one"></div>
                            <div className="bar bar-two"></div>
                            <div className="bar bar-three"></div>
                            <div className="bar bar-four"></div>
                            <div className="bar bar-five"></div>

                        </div>

                        <div className="finance-card-footer">

                            <span>
                                Receitas
                            </span>

                            <span>
                                Despesas
                            </span>

                        </div>

                    </div>

                </div>

            </section>

            <section className="login-form-section">

                <div className="login-container">

                    <div className="mobile-brand">

                        <div className="brand-icon">
                            $
                        </div>

                        <span>
                            Controle Financeiro
                        </span>

                    </div>

                    {children}

                </div>

            </section>

        </main>
    );
}

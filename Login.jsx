import { useState } from 'react';
import axios from "axios";
import API_ENDPOINT from "./config/config";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setLoading(true);

        try {
            const result = await axios.post(
                `${API_ENDPOINT}/users/log`,
                {
                    email: email,
                    password: password
                }
            );

            if (result.data.status) {
                alert(
                    "Login Successful: " + result.data.user.name
                );

                setIsModalOpen(false);

                // Clear the form
                setEmail("");
                setPassword("");

            } else {
                alert("Login Failed: " + result.data.message);
            }

        } catch (error) {
            console.error("Login Error:", error);

            alert(
                "Login Failed: " +
                (error.response?.data?.message ||
                 "Something went wrong. Please try again.")
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Button to open Login Modal */}
            <button
                type="button"
                onClick={() => setIsModalOpen(true)}
            >
                Login
            </button>

            {/* Login Modal */}
            {isModalOpen && (
                <div className="modal">

                    <div className="modal-content">

                        {/* Close Button */}
                        <span
                            className="close"
                            onClick={() => setIsModalOpen(false)}
                        >
                            &times;
                        </span>

                        <h2>Login</h2>

                        {/* Login Form */}
                        <form onSubmit={handleSubmit}>

                            <div className="container">

                                {/* Email Input */}
                                <label htmlFor="email">
                                    <b>Email</b>
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Enter Email"
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                    required
                                />

                                {/* Password Input */}
                                <label htmlFor="password">
                                    <b>Password</b>
                                </label>

                                <input
                                    type="password"
                                    id="password"
                                    placeholder="Enter Password"
                                    value={password}
                                    onChange={(event) =>
                                        setPassword(event.target.value)
                                    }
                                    required
                                />

                                {/* Remember Me */}
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={remember}
                                        onChange={(event) =>
                                            setRemember(event.target.checked)
                                        }
                                    />
                                    Remember me
                                </label>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </button>

                            </div>

                            <div className="container footer">

                                <button
                                    type="button"
                                    className="cancelbtn"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Cancel
                                </button>

                                <span className="psw">
                                    Forgot <a href="/forgot-password">password?</a>
                                </span>

                            </div>

                        </form>

                    </div>
                </div>
            )}
        </>
    );
}

export default Login;
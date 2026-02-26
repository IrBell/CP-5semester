import React, { useState } from 'react'

const LoginForm = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (username === 'admin' && password === 'admin') {
                localStorage.setItem('authToken', 'fake-token');
                onLogin({ username });

            } else {
                setError('invalid username or password');

            }
        }
        catch (err) {
            setError('Failed to login.')
        }
    };
    return (
        <div>
            <h2>Login to admin panel.</h2>
            {error &&
                <div className='loginError'>{error}</div>
            }
            <form onSubmit={handleSubmit}>
                <div>
                    <label >Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                >
                    Login
                </button>

            </form>
        </div>
    );
};

export default LoginForm;
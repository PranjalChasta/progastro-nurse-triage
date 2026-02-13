import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function LoginPage() {
    const { t } = useTranslation();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // TODO: Replace with actual Progastro-API endpoint
            // const response = await axios.post('/api/account/login', { username, password });
            // localStorage.setItem('token', response.data.token);

            // Mock login for now
            await new Promise(resolve => setTimeout(resolve, 1000));
            navigate('/dashboard/home');
        } catch (err) {
            setError(t('invalidCredentials'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-md">
                {/* Logo/Brand */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-heading mb-2">Progastro</h1>
                    <p className="text-body">Nurse Triage Module</p>
                </div>

                {/* Login Card */}
                <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
                    <h2 className="text-2xl font-semibold text-heading mb-6">{t('welcome')}</h2>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-danger rounded-md">
                            <p className="text-danger text-sm">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Username */}
                        <div className="mb-4">
                            <label htmlFor="username" className="block text-sm font-medium text-heading mb-2">
                                {t('username')}
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                                placeholder={t('username')}
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="mb-6">
                            <label htmlFor="password" className="block text-sm font-medium text-heading mb-2">
                                {t('password')}
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                                placeholder={t('password')}
                                required
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-white py-2.5 rounded-md font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? t('signingIn') : t('signIn')}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-body">
                            {t('contactAdmin')}
                        </p>
                    </div>
                </div>

                {/* Copyright */}
                <div className="text-center mt-6">
                    <p className="text-sm text-secondary">
                        © {new Date().getFullYear()} Progastro. {t('allRightsReserved')}
                    </p>
                </div>
            </div>
        </div>
    );
}

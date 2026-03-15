import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        phone: '',
        address: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await authService.register(
                formData.username,
                formData.email,
                formData.password,
                formData.phone,
                formData.address
            );
            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.username?.[0] || err.response?.data?.email?.[0] || 'Registration failed. Please check your details.');
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen flex items-stretch bg-white">
            {/* Left Side: Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-[linear-gradient(135deg,#FEEAC9_0%,#FFCDC9_40%,#FDACAC_100%)] relative items-center justify-center p-12 overflow-hidden">
                <div className="relative z-10 text-center space-y-8">
                    <div className="w-24 h-24 bg-[#FD7979] rounded-3xl mx-auto flex items-center justify-center text-white text-5xl font-bold shadow-2xl rotate-12">
                        M
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-5xl font-black text-[#2A2A2A] tracking-tight">
                            Freshness <br />
                            <span className="text-[#FD7979]">Guaranteed.</span>
                        </h1>
                        <p className="text-slate-600 font-medium text-lg max-w-md mx-auto">
                            Join our community of over 5000+ happy families getting fresh milk delivered daily.
                        </p>
                    </div>
                </div>
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/20 rounded-full blur-3xl"></div>
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/20 rounded-full blur-3xl"></div>
            </div>

            {/* Right Side: Registration Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 bg-[#FFF1CB]/30">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center space-y-2 lg:text-left">
                        <h2 className="text-3xl font-black text-[#2A2A2A] tracking-tight">Create Account</h2>
                        <p className="text-slate-500 font-medium">Join us and experience freshness delivered.</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-3">
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Username"
                            name="username"
                            type="text"
                            placeholder="Pick a unique username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="Email Address"
                            name="email"
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Phone Number"
                                name="phone"
                                type="tel"
                                placeholder="9876543210"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <Input
                            label="Delivery Address"
                            name="address"
                            type="text"
                            placeholder="123 Dairy Lane, Milk City"
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />

                        <Button
                            type="submit"
                            className="w-full bg-[#FD7979] hover:bg-[#FDACAC] shadow-lg shadow-[#FD7979]/20 font-black py-4"
                            size="lg"
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : 'Get Started Now'}
                        </Button>
                    </form>

                    <p className="text-center text-slate-500 font-bold text-sm">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[#FD7979] hover:text-[#FDACAC] transition-colors">
                            Sign in here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;

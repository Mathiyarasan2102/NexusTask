import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await register(name, email, password);
        if (res.success) {
            toast.success('Registration successful!');
            navigate('/dashboard');
        } else {
            toast.error(res.message);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto h-[90vh] lg:py-0">
            <div className="w-full bg-gray-900 rounded-lg shadow-xl md:mt-0 sm:max-w-md xl:p-0 border border-gray-800">
                <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                    <h1 className="text-xl font-bold leading-tight tracking-tight text-white md:text-2xl">
                        Create an account
                    </h1>
                    <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-300">Your name</label>
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="bg-gray-800 border border-gray-700 text-white sm:text-sm rounded-lg focus:ring-purple-600 focus:border-purple-600 block w-full p-2.5 placeholder-gray-500" placeholder="John Doe" required="" autoComplete="name" />
                        </div>
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-300">Your email</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-gray-800 border border-gray-700 text-white sm:text-sm rounded-lg focus:ring-purple-600 focus:border-purple-600 block w-full p-2.5 placeholder-gray-500" placeholder="name@company.com" required="" autoComplete="email" />
                        </div>
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-300">Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="bg-gray-800 border border-gray-700 text-white sm:text-sm rounded-lg focus:ring-purple-600 focus:border-purple-600 block w-full p-2.5 placeholder-gray-500" required="" autoComplete="new-password" />
                        </div>
                        <button type="submit" className="w-full text-white bg-purple-600 hover:bg-purple-700 focus:ring-4 focus:outline-none focus:ring-purple-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-200">Sign up</button>
                        <p className="text-sm font-light text-gray-400">
                            Already have an account? <Link to="/login" className="font-medium text-purple-400 hover:underline">Login here</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};
export default Register;

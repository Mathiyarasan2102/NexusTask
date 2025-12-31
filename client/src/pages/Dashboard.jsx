import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchTasks = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5000/api/tasks', config);
            setTasks(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            toast.error("Failed to fetch tasks");
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user) {
            navigate('/login');
        } else {
            fetchTasks();
        }
    }, [user, navigate]);

    const addTask = async (e) => {
        e.preventDefault();
        if (!title) return;
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.post('http://localhost:5000/api/tasks', { title, description }, config);
            setTasks([data, ...tasks]);
            setTitle('');
            setDescription('');
            toast.success("Task added successfully");
        } catch (error) {
            console.error(error);
            toast.error("Failed to add task");
        }
    };

    const deleteTask = async (id) => {
        toast((t) => (
            <div className="flex flex-col gap-2">
                <span className="font-medium text-white">Delete this task?</span>
                <div className="flex gap-2 justify-end mt-2">
                    <button
                        className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors"
                        onClick={() => toast.dismiss(t.id)}
                    >
                        Cancel
                    </button>
                    <button
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition-colors"
                        onClick={async () => {
                            toast.dismiss(t.id);
                            try {
                                const config = {
                                    headers: {
                                        Authorization: `Bearer ${user.token}`,
                                    },
                                };
                                await axios.delete(`http://localhost:5000/api/tasks/${id}`, config);
                                setTasks(tasks.filter((task) => task._id !== id));
                                toast.success("Task deleted");
                            } catch (error) {
                                console.error(error);
                                toast.error("Failed to delete task");
                            }
                        }}
                    >
                        Delete
                    </button>
                </div>
            </div>
        ), {
            duration: 8000, // Give user enough time
            style: {
                background: '#1f2937',
                border: '1px solid #374151',
                padding: '16px',
            },
        });
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
            const { data } = await axios.put(`http://localhost:5000/api/tasks/${id}`, { status: newStatus }, config);
            setTasks(tasks.map((task) => task._id === id ? data : task));
            toast.success(`Task marked as ${newStatus}`);
        } catch (error) {
            console.error(error);
            toast.error("Failed to update status");
        }
    }

    return (
        <div className="container mx-auto px-4 py-8 mt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Card */}
                <div className="md:col-span-1">
                    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 shadow-lg">
                        <div className="flex flex-col items-center">
                            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl font-bold text-white mb-4 shadow-lg shadow-purple-500/20">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="text-xl font-bold text-white">{user?.name}</h2>
                            <p className="text-gray-400">{user?.email}</p>
                            <div className="mt-6 w-full">
                                <div className="flex justify-between text-sm text-gray-400 mb-2">
                                    <span>Tasks Pending</span>
                                    <span className="text-white font-mono">{tasks.filter(t => t.status === 'pending').length}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-400">
                                    <span>Tasks Completed</span>
                                    <span className="text-white font-mono">{tasks.filter(t => t.status === 'completed').length}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Add Task Form */}
                    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 shadow-lg mt-6">
                        <h3 className="text-lg font-bold text-white mb-4">Add New Task</h3>
                        <form onSubmit={addTask} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Task Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full bg-gray-800 border border-gray-700 text-white rounded p-2 focus:ring-purple-500 focus:border-purple-500 placeholder-gray-500"
                            />
                            <textarea
                                placeholder="Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full bg-gray-800 border border-gray-700 text-white rounded p-2 focus:ring-purple-500 focus:border-purple-500 placeholder-gray-500"
                                rows="3"
                            ></textarea>
                            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded transition-colors shadow-lg shadow-purple-900/20">
                                Add Task
                            </button>
                        </form>
                    </div>
                </div>

                {/* Task List */}
                <div className="md:col-span-2 space-y-4">
                    <h2 className="text-2xl font-bold text-white mb-4">My Tasks</h2>
                    {loading ? (
                        <div className="flex justify-center p-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                        </div>
                    ) : tasks.length === 0 ? (
                        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 text-center">
                            <p className="text-gray-400">No tasks found. Add one to get started!</p>
                        </div>
                    ) : (
                        tasks.map((task) => (
                            <div key={task._id} className="bg-gray-900 border border-gray-800 rounded-lg p-4 shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all hover:border-purple-500/50 group">
                                <div className="flex-1">
                                    <h3 className={`text-lg font-semibold ${task.status === 'completed' ? 'text-gray-500 line-through' : 'text-white group-hover:text-purple-300 transition-colors'}`}>
                                        {task.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm mt-1">{task.description}</p>
                                    <span className={`inline-block mt-2 px-2 py-0.5 text-xs rounded border ${task.status === 'completed' ? 'bg-green-900/30 border-green-800 text-green-300' : 'bg-yellow-900/30 border-yellow-800 text-yellow-300'}`}>
                                        {task.status}
                                    </span>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => toggleStatus(task._id, task.status)}
                                        className={`p-2 rounded hover:bg-gray-800 transition-colors ${task.status === 'completed' ? 'text-yellow-400' : 'text-green-400'}`}
                                        title={task.status === 'completed' ? 'Mark Pending' : 'Mark Completed'}
                                    >
                                        <span className="text-xl">{task.status === 'completed' ? '↺' : '✓'}</span>
                                    </button>
                                    <button
                                        onClick={() => deleteTask(task._id)}
                                        className="p-2 text-red-400 hover:bg-gray-800 rounded transition-colors"
                                        title="Delete"
                                    >
                                        <span className="text-xl">🗑</span>
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
export default Dashboard;

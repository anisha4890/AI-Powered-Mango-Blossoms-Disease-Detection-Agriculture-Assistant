import { Link } from "react-router-dom";
import {
    FaLeaf,
    FaGithub,
    FaLinkedin,
    FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-green-900 text-white mt-20">

            <div className="max-w-7xl mx-auto px-8 py-14 grid md:grid-cols-4 gap-12">

                {/* Logo */}

                <div>

                    <div className="flex items-center gap-3">

                        <FaLeaf className="text-4xl text-green-300" />

                        <div>

                            <h2 className="text-2xl font-bold">

                                AgriMitra AI

                            </h2>

                            <p className="text-green-200 text-sm">

                                Mango Blossoms Disease Detection

                            </p>

                        </div>

                    </div>

                    <p className="mt-5 text-green-100 leading-7">

                        AI Powered Mango Blossoms Disease Detection &
                        Agricultural Assistant developed using Computer
                        Vision, YOLOv8 Segmentation and Mamba AI.

                    </p>

                </div>

                {/* Quick Links */}

                <div>

                    <h3 className="text-xl font-semibold mb-5">

                        Quick Links

                    </h3>

                    <div className="flex flex-col gap-3">

                        <Link to="/" className="hover:text-green-300">
                            Home
                        </Link>

                        <Link to="/detect" className="hover:text-green-300">
                            Detection
                        </Link>

                        <Link to="/chat" className="hover:text-green-300">
                            AI Assistant
                        </Link>

                        <Link to="/performance" className="hover:text-green-300">
                            Performance
                        </Link>

                        <Link to="/about" className="hover:text-green-300">
                            About
                        </Link>

                    </div>

                </div>

                {/* Technologies */}

                <div>

                    <h3 className="text-xl font-semibold mb-5">

                        Technologies

                    </h3>

                    <div className="space-y-3 text-green-100">

                        <p>YOLOv8 Segmentation</p>

                        <p>Mamba AI</p>

                        <p>FastAPI</p>

                        <p>React.js</p>

                        <p>Tailwind CSS</p>

                        <p>OpenCV</p>

                    </div>

                </div>

                {/* Contact */}

                <div>

                    <h3 className="text-xl font-semibold mb-5">

                        Contact

                    </h3>

                    <div className="space-y-4">

                        <div className="flex items-center gap-3">

                            <FaEnvelope />

                            <span>
                                anisha4890@gmail.com
                            </span>
                            <div className="flex items-center gap-3">
                                📞
                                <span>+91 7667331079</span>
                            </div>
                        </div>

                        <div className="flex gap-5 text-2xl mt-5">

                            <FaGithub className="cursor-pointer hover:text-green-300 transition" />

                            <a
                                href="https://www.linkedin.com/in/anisha-kumari-34283629b/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaLinkedin className="cursor-pointer hover:text-green-300 transition" />
                            </a>
                        </div>

                    </div>

                </div>

            </div>

            <div className="border-t border-green-800">

                <div className="max-w-7xl mx-auto px-8 py-5 flex flex-col md:flex-row justify-between items-center text-sm text-green-200">

                    <p>

                        © 2026 AgriMitra AI. All Rights Reserved.

                    </p>

                    <p>

                        Developed by <span className="font-semibold">Anisha Kumari</span>

                    </p>

                </div>

            </div>

        </footer>
    );
}
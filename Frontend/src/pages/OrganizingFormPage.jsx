import { useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import api from "../api";

const EventForm = () => {
    const [formData, setFormData] = useState({
        eventName: "",
        eventType: "internship",
        about: "## for Heading \n\n- for List Item 1\n- for List Item 2\n\n**for Bold Text**",
        startDate: "",
        endDate: "",
        prize: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const [selected, setselected] = useState("write");

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Event Data Submitted:", formData);
        await api.post("/api/v1/event/organize", formData);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-6 text-gray-100 font-sans">
            <form
                onSubmit={handleSubmit}
                className="w-2/3 max-w-4xl p-8 rounded-2xl bg-[#0b0b0b] border border-gray-800 shadow-lg"
            >
                <header className="mb-8">
                    <h2 className="text-3xl font-extrabold text-white">
                        Organize Event
                    </h2>
                    <p className="text-gray-400 text-sm mt-1">
                        Fill in the details to launch your next big thing.
                    </p>
                </header>

                <div className="space-y-6">
                    {/* Event Name */}
                    <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5 ml-1">
                            Name of Event
                        </label>
                        <input
                            type="text"
                            name="eventName"
                            required
                            className="w-full bg-[#151515] border border-gray-700 rounded-xl p-3 focus:ring-2 focus:ring-gray-400 focus:border-transparent outline-none transition-all placeholder:text-gray-600 text-gray-100"
                            placeholder="e.g. Global AI Hackathon"
                            onChange={handleChange}
                        />
                    </div>

                    {/* Event Type */}
                    <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5 ml-1">
                            Type
                        </label>
                        <select
                            name="eventType"
                            className="w-full bg-[#151515] border border-gray-700 rounded-xl p-3 focus:ring-2 focus:ring-gray-400 outline-none appearance-none cursor-pointer text-gray-100"
                            onChange={handleChange}
                        >
                            <option value="internship">Internship</option>
                            <option value="hackathon">Hackathon</option>
                        </select>
                    </div>

                    {/* About */}
                    <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5 ml-1">
                            About the Event
                        </label>

                        <div className="focus:ring-1 focus:ring-gray-400">
                            <div className="h-10 border border-b-0 border-gray-700 bg-[#151515] rounded-t-md flex items-center justify-start pl-2">
                                <button
                                    type="button"
                                    onClick={() => setselected("write")}
                                    className={`px-4 py-2 rounded-t-md text-sm ${selected === "write" ? "text-white bg-gray-800" : "text-gray-400"}`}
                                >
                                    Write
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setselected("preview")}
                                    className={`px-4 py-2 rounded-t-md text-sm ${selected === "preview" ? "text-white bg-gray-800" : "text-gray-400"}`}
                                >
                                    Preview
                                </button>
                            </div>
                            {selected === "write" ? (
                                <textarea
                                    name="about"
                                    rows="7"
                                    value={formData.about}
                                    className="w-full bg-[#151515] rounded-b-md border border-gray-700 p-3 outline-none focus:ring-2 focus:ring-gray-400 transition-all resize-y text-gray-100"
                                    placeholder="What is this event about?"
                                    onChange={handleChange}
                                ></textarea>
                            ) : (
                                <div className="w-full bg-[#151515] rounded-b-md border border-gray-700 p-3 outline-none transition-all resize-y">
                                    <article className="prose prose-invert max-w-none text-sm">
                                        <Markdown remarkPlugins={[remarkGfm]}>
                                            {formData.about}
                                        </Markdown>
                                    </article>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Date Range Row */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5 ml-1">
                                Start Date
                            </label>
                            <input
                                type="date"
                                name="startDate"
                                required
                                className="w-full bg-[#151515] border border-gray-700 rounded-xl p-3 focus:ring-2 focus:ring-gray-400 outline-none text-gray-200 text-gray-100"
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5 ml-1">
                                End Date
                            </label>
                            <input
                                type="date"
                                name="endDate"
                                required
                                className="w-full bg-[#151515] border border-gray-700 rounded-xl p-3 focus:ring-2 focus:ring-gray-400 outline-none text-gray-200 text-gray-100"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Prize */}
                    <div>
                        <label className="block text-xs uppercase tracking-wider font-semibold text-gray-400 mb-1.5 ml-1">
                            Prize / Stipend
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                                $
                            </span>
                            <input
                                type="text"
                                name="prize"
                                className="w-full bg-[#151515] border border-gray-700 rounded-xl p-3 pl-7 focus:ring-2 focus:ring-gray-400 outline-none text-gray-100"
                                placeholder="0.00"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-4 rounded-xl shadow-md transform transition-all active:scale-[0.98] mt-4"
                    >
                        Publish Event
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EventForm;

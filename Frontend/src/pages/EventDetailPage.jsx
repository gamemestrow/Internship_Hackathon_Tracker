import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

const markdownContent = `
# # Header 1
## ## Header 2
### ### Header 3

**This is Bold**
*This is Italic*
~~This is Strikethrough~~

---

### Lists and Tasks
* Item A
* Item B
  * Sub-item B1
1. First Ordered Item
2. Second Ordered Item

* [ ] Unfinished Task
* [x] Completed Task

### Links and Media
[This is a Link to Google](https://google.com)

An image:
![Sample Image](https://via.placeholder.com/150)

### Quotes and Code
> This is a blockquote. It should have a border on the left and perhaps italic text.
`;
import { useNavigate } from "react-router-dom";

const EventDetailPage = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-[#242424] text-gray-300 px-6 md:px-40 py-10 w-full font-sans">
            <div className="w-full max-w-7xl mx-auto">
                {/* Banner Section */}
                <div className="w-full border-gray-600 h-80 border-b-2 relative box-border bg-[#2d2d2d] rounded-t-3xl overflow-visible">
                    {/* Avatar/Logo Positioning */}
                    <div className="w-48 h-48 bg-indigo-600 rounded-full absolute border-[#242424] border-8 box-border top-full left-[85%] transform -translate-x-1/2 -translate-y-1/2 shadow-xl flex items-center justify-center text-white text-4xl font-bold">
                        🚀
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full flex flex-col md:flex-row mt-12 gap-12">
                    {/* Left Column: Details */}
                    <div className="md:w-3/4 border-r border-gray-700 pr-0 md:pr-12">
                        <h1 className="text-5xl font-extrabold text-white mb-4">
                            Byte-Dash Hackathon 2026
                        </h1>
                        <span className="bg-indigo-900/50 text-indigo-300 px-4 py-1 rounded-full text-sm font-semibold tracking-wide border border-indigo-500/30">
                            HACKATHON
                        </span>

                        <div className="mt-12">
                            <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-indigo-500 pl-4">
                                About the Event
                            </h2>
                            <article className="prose prose-invert max-w-none text-sm">
                                <Markdown remarkPlugins={[remarkGfm]}>
                                    {markdownContent}
                                </Markdown>
                            </article>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                            <div>
                                <h2 className="text-xl font-bold text-white mb-4">
                                    Duration & Prize
                                </h2>
                                <p className="text-gray-400">
                                    Total Duration:{" "}
                                    <span className="text-white font-semibold">
                                        48 Hours
                                    </span>
                                </p>
                                <p className="text-gray-400 mt-2">
                                    Prize Pool:{" "}
                                    <span className="text-green-400 font-bold">
                                        $5,000 USD
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sidebar */}
                    <div className="md:w-1/4 mt-20">
                        <h2 className="text-2xl font-bold text-white mb-6">
                            Judges
                        </h2>
                        <div className="space-y-6">
                            {[1, 2, 3].map((judge) => (
                                <div
                                    key={judge}
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="w-12 h-12 rounded-lg bg-gray-700 group-hover:bg-indigo-500 transition-colors"></div>
                                    <div>
                                        <p className="text-white font-semibold">
                                            Judge Name {judge}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Expertise Area
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => navigate("/register")}
                            className="w-full mt-10 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-500/10">
                            Register Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetailPage;

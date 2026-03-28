import { CrownIcon, History, Layers, Plus, Wand2 } from "lucide-react";
import { Button } from "../../common/button";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../common/dialog";
import { Textarea } from "../../common/textarea";
import {
  useGetPromptQuery,
  usePromptMutation,
} from "../../../features/createPrompt/create.Api";
import { datamap } from "../../../assets/data";
import { useDispatch } from "react-redux";
import { setPromptes } from "../../../features/createPrompt/create.slice";
import { toast } from "sonner";

function Sidebar() {
  const dispatch = useDispatch();
  const [prompt, setPrompt] = useState("");
  const [getprompt, setGetPrompt] = useState([]);

  const [createPrompt, { isLoading }] = usePromptMutation();

  const { data } = useGetPromptQuery();

  useEffect(() => {
    if (data) {
      setGetPrompt(data);
    }
  }, [data, setGetPrompt]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }
    try {
      const res = await createPrompt({ prompt }).unwrap();
      dispatch(setPromptes(res?.data));
      toast.success("Generated successfully!");
      setPrompt("");
    } catch (error) {
      console.error(error);
    }
  };

  const selecthandler = (item) => {
    dispatch(setPromptes(item));
  };

 
  return (
    <div className="w-64 bar h-screen sticky top-0 overflow-y-auto border-r border-slate-700 hidden lg:flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <Wand2 className="w-4 h-4" />
          Generate UI
        </h3>
        {/* add button */}
        <Dialog>
          <DialogTrigger className="w-full py-3 cursor-pointer bg-linear-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white rounded-lg font-semibold transition flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" />
            New Generation
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Give a prompt to generate UI</DialogTitle>
            </DialogHeader>

            {/* Prompt Input */}
            <Textarea
              placeholder="e.g. Create a modern login page with glassmorphism design"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            {/* Button */}
            <Button
              onClick={handleGenerate}
              disabled={isLoading}
              className="mt-4 w-full"
            >
              {isLoading ? "Generating..." : "Generate"}
            </Button>
          </DialogContent>
        </Dialog>
        {/* add button */}
      </div>

      <div className="p-6 border-b border-slate-700">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <Layers className="w-4 h-4" />
          Templates
        </h3>
        <div className="space-y-2">
          {datamap.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `w-full px-3 py-4 rounded-lg border border-purple-500/50 text-slate-200 transition flex items-center gap-2 hover:bg-purple-600/50 ${
                  isActive
                    ? "bg-purple-600/30 border-purple-400"
                    : "bg-transparent"
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              <span className="text-sm">{item.name}</span>
              {/* <span className="ml-auto text-xs bg-purple-600 px-2 py-1 rounded-full">
                {item.num}
              </span> */}
            </NavLink>
          ))}
        </div>
      </div>

      <div className="p-6 border-b border-slate-700 flex-1">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <History className="w-4 h-4 " />
          Recent Projects
        </h3>
        <div className="space-y-2 ">
          {/*ss  */}
          {getprompt?.data
            ?.slice(0, 15)
            .reverse()
            .slice(0, 5)
            .map((item, index) => {
              const isNew =
                new Date() - new Date(item.createdAt) < 24 * 60 * 60 * 1000;

              return (
                <div
                  onClick={() => selecthandler(item)}
                  key={item.id || index}
                  className="p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition cursor-pointer group relative"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex flex-col gap-1">
                      {/* The New Tag */}
                      {isNew && (
                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">
                          ● New
                        </span>
                      )}
                      <span className="text-sm text-slate-300 group-hover:text-slate-200">
                        {item.prompt.slice(0, 30) + "....."}
                      </span>
                    </div>
                    <i className="fas fa-ellipsis-v text-slate-600 text-xs opacity-0 group-hover:opacity-100"></i>
                  </div>
                  <span className="text-xs text-slate-500">
                    {item.createdAt.slice(0, 10)}
                  </span>
                </div>
              );
            })}
          {/* ss */}
        </div>
      </div>

      <div className="p-6 border-t border-slate-700">
        <div className="bg-linear-to-b mb-19 from-purple-600/20 to-cyan-500/20 border border-purple-500/30 rounded-lg p-4">
          <CrownIcon className="text-amber-400 text-2xl mb-2" />
          <p className="text-sm text-slate-300 mb-3">Unlock Pro Features</p>
          <Button className="w-full bg-linear-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white py-2 rounded-lg font-semibold text-sm transition">
            Upgrade Now
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

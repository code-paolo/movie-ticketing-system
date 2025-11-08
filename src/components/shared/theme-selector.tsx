import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useThemeStore } from "@/stores/theme-store";

export const ThemeSelector = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <Select value={theme} onValueChange={setTheme}>
      <SelectTrigger className="w-[140px]">
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v6m0 6v6m8.66-14.66l-4.24 4.24m-4.24 4.24l-4.24 4.24M23 12h-6m-6 0H1m19.66 8.66l-4.24-4.24m-4.24-4.24l-4.24-4.24" />
          </svg>
          <SelectValue />
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="midnight">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-500 to-blue-900" />
            <span>Midnight</span>
          </div>
        </SelectItem>
        <SelectItem value="cinema">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-purple-600" />
            <span>Cinema</span>
          </div>
        </SelectItem>
        <SelectItem value="teal">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#016B61] to-[#70B2B2]" />
            <span>Teal</span>
          </div>
        </SelectItem>
        <SelectItem value="sunset">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-400 to-red-500" />
            <span>Sunset</span>
          </div>
        </SelectItem>
        <SelectItem value="ocean">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500" />
            <span>Ocean</span>
          </div>
        </SelectItem>
        <SelectItem value="forest">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-600" />
            <span>Forest</span>
          </div>
        </SelectItem>
        <SelectItem value="rose">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-500" />
            <span>Rose</span>
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
};

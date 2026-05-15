import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"
import { cn } from "./utils"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row gap-2",
        month: "flex flex-col gap-4",
        month_caption: "flex justify-center pt-1 relative items-center w-full",
        caption_label: "text-sm font-medium text-white",
        nav: "flex items-center gap-1",
        button_previous: "absolute left-1 h-7 w-7 bg-transparent border border-white/20 rounded-md flex items-center justify-center opacity-50 hover:opacity-100 cursor-pointer text-white",
        button_next: "absolute right-1 h-7 w-7 bg-transparent border border-white/20 rounded-md flex items-center justify-center opacity-50 hover:opacity-100 cursor-pointer text-white",
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday: "text-gray-500 rounded-md w-9 font-normal text-[0.8rem] text-center",
        week: "flex w-full mt-2",
        day: "relative p-0 text-center text-sm",
        day_button: "h-9 w-9 rounded-md font-normal text-white hover:bg-white/10 cursor-pointer flex items-center justify-center mx-auto transition-colors",
        selected: "[&>button]:bg-purple-600 [&>button]:text-white [&>button]:hover:bg-purple-600",
        today: "[&>button]:border [&>button]:border-purple-500",
        outside: "[&>button]:text-gray-600 [&>button]:opacity-50",
        disabled: "[&>button]:text-gray-600 [&>button]:opacity-30 [&>button]:cursor-not-allowed",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left"
            ? <ChevronLeft className="h-4 w-4" />
            : <ChevronRight className="h-4 w-4" />,
      }}
      {...props}
    />
  )
}

export { Calendar }
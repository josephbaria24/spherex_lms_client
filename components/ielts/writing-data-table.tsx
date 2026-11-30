import { cn } from "@/lib/utils"

export function WritingDataTable({
  title,
  headers,
  rows,
}: {
  title: string
  headers: string[]
  rows: string[][]
}) {
  return (
    <div className="overflow-x-auto">
      <p className="mb-2 text-center text-sm font-bold">{title}</p>
      <table className="w-full min-w-[28rem] border-collapse text-sm">
        <thead>
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="border border-slate-800 px-2 py-1 text-center font-semibold dark:border-slate-300"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td
                  key={`${row[0]}-${index}`}
                  className={cn(
                    "border border-slate-800 px-2 py-1 dark:border-slate-300",
                    index === 0 ? "text-left" : "text-center",
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

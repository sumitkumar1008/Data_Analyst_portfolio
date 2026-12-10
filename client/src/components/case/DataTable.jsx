export default function DataTable({ headers, rows, renderRow }) {
  return (
    <div className="min-w-0 flex-1 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[13px] sm:text-[14px]">
        <thead>
          <tr className="bg-[#EEF2F6] text-[#14243B]">
            {headers.map((h) => (
              <th key={h} scope="col" className="px-3 py-2.5 text-xs font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DDE3EA] text-[#3B4757]">
          {rows.map((row, idx) => renderRow(row, idx))}
        </tbody>
      </table>
    </div>
  );
}

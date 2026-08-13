import { motion } from "framer-motion";
import { Edit2, Trash2, MoreHorizontal } from "lucide-react";

export const DataTable = ({ columns, data }) => {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-xl shadow-2xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/[0.05] bg-white/[0.01]">
            {columns.map((col, index) => (
              <th key={index} className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {col.header}
              </th>
            ))}
            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <motion.tbody 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
          }}
        >
          {data.map((row, rowIndex) => (
            <motion.tr 
              key={rowIndex}
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              className="border-b border-white/[0.02] hover:bg-white/[0.04] transition-colors group cursor-pointer"
            >
              {columns.map((col, colIndex) => (
                <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                  {col.cell ? col.cell(row) : row[col.accessor]}
                </td>
              ))}
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 text-gray-400 hover:text-primary transition-colors rounded-md hover:bg-primary/10">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-gray-400 hover:text-rose-400 transition-colors rounded-md hover:bg-rose-400/10">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </motion.tr>
          ))}
        </motion.tbody>
      </table>
    </div>
  );
};
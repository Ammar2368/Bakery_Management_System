import { Badge } from "../ui/Badge";
import { formatCurrency } from "../../utils/formatCurrency";
import { motion } from "framer-motion";

export const RecentOrders = ({ orders }) => {
  const getStatusVariant = (status) => {
    switch (status.toLowerCase()) {
      case "completed": return "success";
      case "processing": return "warning";
      case "cancelled": return "danger";
      default: return "default";
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-white font-medium">Recent Orders</h3>
        <button className="text-sm text-primary hover:text-primary-hover transition-colors">
          View all
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 -mr-2">
        <div className="space-y-3">
          {orders.map((order, index) => (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              key={order.id}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-hover transition-colors group border border-transparent hover:border-border cursor-pointer"
            >
              <div>
                <p className="text-sm font-medium text-white group-hover:text-primary transition-colors">
                  {order.customer_name}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{order.items_count} items • {order.time_ago}</p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="text-sm font-medium text-white">{formatCurrency(order.total)}</span>
                <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
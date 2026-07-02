export type ServiceType = "storage" | "delivery" | "recycle";

export type OrderStatus =
  | "submitted"
  | "waiting_handover"
  | "stored"
  | "in_storage"
  | "waiting_pickup"
  | "grouping"
  | "shipped"
  | "estimating"
  | "waiting_confirm"
  | "completed"
  | "cancelled";

export interface Order {
  id: string;
  serviceType: ServiceType;
  userName: string;
  phone: string;
  campus?: string;
  dormBuilding?: string;
  handoverLocation: string;
  luggageCount?: number;
  appointmentTime?: string;
  status: OrderStatus;
  price: number;
  remark?: string;
  createdAt: string;
  storageStartDate?: string;
  storageEndDate?: string;
  receiverName?: string;
  receiverPhone?: string;
  receiverAddress?: string;
  destinationCity?: string;
  acceptGroupDelivery?: boolean;
  recycleCategory?: string[];
  recycleCount?: string;
  recycleDescription?: string;
  luggageCodes?: string[];
}

export const orderStatusText: Record<OrderStatus, string> = {
  submitted: "已提交",
  waiting_handover: "待交接",
  stored: "已入库",
  in_storage: "寄存中",
  waiting_pickup: "待取回",
  grouping: "拼单中",
  shipped: "已发出",
  estimating: "待估价",
  waiting_confirm: "待确认",
  completed: "已完成",
  cancelled: "已取消",
};

export const serviceTypeText: Record<ServiceType, string> = {
  storage: "短期寄存",
  delivery: "拼单代寄",
  recycle: "回收变现",
};

import React from "react";
import { HugeiconsIcon } from "@hugeicons/react-native";
import * as FreeIcons from "@hugeicons/core-free-icons";

const ICON_ALIASES = {
  ArrowLeft: "ArrowLeft", ArrowRight: "ArrowRight", ChevronLeft: "ArrowLeft",
  ChevronRight: "ArrowRight", ChevronDown: "ArrowDown", ChevronUp: "ArrowUp",
  X: "Cancel", CircleX: "Cancel", XCircle: "Cancel", Check: "Tick",
  CircleCheck: "CheckmarkCircle", CheckCircle: "CheckmarkCircle",
  CheckCircle2: "CheckmarkCircle", CircleCheckBig: "CheckmarkCircle",
  Bell: "Notification", BellOff: "NotificationOff", Search: "Search",
  Home: "Home", House: "Home", Landmark: "Bank", IndianRupee: "Rupee",
  Wallet: "Wallet", WalletCards: "Wallet", CreditCard: "CreditCard",
  FileText: "File01", Files: "File02", FileImage: "Image",
  Image: "Image", Images: "Image", Camera: "Camera",
  MapPin: "Location", MapPinned: "Location", Calendar: "Calendar",
  CalendarDays: "Calendar", CalendarCheck2: "CalendarCheck",
  Clock: "Clock", Clock3: "Clock", Phone: "Call", PhoneCall: "Call", Mail: "Mail",
  MessageCircle: "Message", MessageSquareMore: "Message",
  Headphones: "Headphones", Headset: "Headphones", Info: "Information",
  CircleHelp: "HelpCircle", AlertCircle: "AlertCircle",
  AlertTriangle: "Alert", TriangleAlert: "Alert", Shield: "Shield",
  ShieldCheck: "ShieldCheck", ShieldAlert: "ShieldAlert",
  User: "User", UserRound: "User", Users: "UserGroup", UsersRound: "UserGroup",
  UserRoundCheck: "UserCheck", UserRoundX: "UserRemove",
  Settings: "Settings", Lock: "Lock", LockKeyhole: "Lock",
  Eye: "View", EyeOff: "ViewOff", Upload: "Upload", CloudUpload: "CloudUpload",
  Download: "Download", Trash2: "Delete", Pencil: "Edit", PencilLine: "Edit",
  Edit2: "Edit", Copy: "Copy", RefreshCw: "Refresh", RefreshCw: "Refresh",
  RefreshCw: "Refresh", RotateCw: "Refresh", RotateCcw: "Refresh",
  Play: "Play", PlayCircle: "PlayCircle", SquarePlay: "Play", Star: "Star", Globe: "Globe",
  Building2: "Building", Briefcase: "Briefcase", BriefcaseBusiness: "Briefcase",
  Banknote: "Money", Coins: "Coins", DollarSign: "Dollar", PiggyBank: "PiggyBank",
  TrendingUp: "TradeUp", BarChart2: "Chart", ClipboardList: "Task",
  ClipboardCheck: "TaskDone", Receipt: "Receipt", IdCard: "IdentityCard",
  Fingerprint: "Fingerprint", KeyRound: "Key", Zap: "Flash",
  LogOut: "Logout", Plus: "Add", PlusCircle: "AddCircle", Minus: "Remove",
  Send: "Sent", Navigation: "Navigation", Tractor: "Tractor", Car: "Car",
  Sun: "Sun", Bath: "Bath", Lamp: "Lamp", ChefHat: "ChefHat",
  Ruler: "Ruler", Percent: "Percent", History: "Clock",
  MoreHorizontal: "More", SlidersHorizontal: "Filter", ExternalLink: "Link",
  WifiOff: "WifiOff", ServerCrash: "Server", ScanLine: "Scan",
  CircleDollarSign: "DollarCircle", BadgeCheck: "CheckmarkBadge",
  BadgeIndianRupee: "Rupee", CircleUserRound: "UserCircle",
  ContactRound: "Contact", PersonStanding: "User", VenusAndMars: "Gender",
  Megaphone: "Megaphone", Lightbulb: "Bulb", MailCheck: "MailCheck",
  Handshake: "Handshake", Ticket: "Ticket", Bot: "Bot", Vote: "Vote",
  MessageSquarePlus: "MessageAdd", FileWarning: "FileWarning",
  CircleDot: "Radio", Circle: "Circle", Square: "Square",
  CheckSquare: "CheckSquare", ArrowUp: "ArrowUp", ArrowDown: "ArrowDown",
  SearchX: "Search", CloudUpload: "CloudUpload", Banknote: "Money",
  VerifiedUser: "UserCheck",
  Bolt: "Flash",
  Description: "File01",
  KeyboardArrowDown: "ArrowDown",
  Check: "Tick",
  CheckCircle: "CheckmarkCircle",
  CloudUpload: "CloudUpload",
  Lock: "Lock",
  CurrencyRupee: "Rupee",
  AccountBalanceWallet: "Wallet",
  ArrowForward: "ArrowRight",
  ArrowBack: "ArrowLeft",
  Close: "Cancel",
  Person: "User",
  LocationOutline: "Location",
  DirectionsCar: "Car",
  MenuBook: "BookOpen",
  Search: "Search",
  Tune: "Filter",
  ChevronRight: "ArrowRight",
  HeadsetMic: "Headphones",
  Event: "Calendar",
  CallOutline: "Call",
  City: "Building",
  Map: "Map",
  School: "BookOpen",
  EventAvailable: "CalendarCheck",
  TrendingUp: "TradeUp",
  BarChart: "Chart",
  Image: "Image",
  Cancel: "Cancel",
  PhoneInTalk: "Call",
  ReceiptLong: "Receipt",
  Visibility: "View",
  Notifications: "Notification",
  PersonOutline: "User",
  CalendarOutline: "Calendar",
  MaleFemaleOutline: "Gender",
  HomeOutline: "Home",
  Camera: "Camera",
  Send: "Sent",
  CreditCard: "CreditCard",
  Fingerprint: "Fingerprint",
  Mail: "Mail",
  ContentCopy: "Copy",
  Schedule: "Clock",
  Agriculture: "Tractor",
  MonetizationOn: "Money",
  AccountBalance: "Bank",
  AccessTime: "Clock",
  CalendarToday: "Calendar",
  ShoppingBag: "ShoppingBag",
  Balance: "Balance",
  Badge: "Badge",
  OfficeBuilding: "Building",
  Business: "Building",
  BriefcaseOutline: "Briefcase",
  Edit: "Edit",
  Location: "Location"
};

const normalize = (value) => String(value || "").replace(/Icon$/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase().replace(/[^a-z0-9]/g,"");
const iconKeys = Object.keys(FreeIcons).filter((key) => key.endsWith("Icon"));

function resolveIcon(name) {
  const wanted = normalize(ICON_ALIASES[name] || name);
  const exact = iconKeys.find((key) => normalize(key) === wanted);
  if (exact) return FreeIcons[exact];
  const starts = iconKeys.find((key) => normalize(key).startsWith(wanted));
  if (starts) return FreeIcons[starts];
  const contains = iconKeys.find((key) => normalize(key).includes(wanted));
  if (contains) return FreeIcons[contains];
  const fallback = iconKeys.find((key) => /help|information|circle/i.test(key)) || iconKeys[0];
  return FreeIcons[fallback];
}

function HugeIcon({ iconName, size = 24, color = "#111827", style, strokeWidth, ...props }) {
  const icon = resolveIcon(iconName);
  return <HugeiconsIcon icon={icon} size={size} color={color} style={style} {...props} />;
}

const makeIcon = (name) => {
  const Component = (props) => <HugeIcon iconName={name} {...props} />;
  Component.displayName = `${name}HugeIcon`;
  return Component;
};

export const AlertCircle = makeIcon("AlertCircle");
export const AlertTriangle = makeIcon("AlertTriangle");
export const ArrowLeft = makeIcon("ArrowLeft");
export const ArrowRight = makeIcon("ArrowRight");
export const BadgeCheck = makeIcon("BadgeCheck");
export const BadgeIndianRupee = makeIcon("BadgeIndianRupee");
export const Banknote = makeIcon("Banknote");
export const BarChart2 = makeIcon("BarChart2");
export const Bath = makeIcon("Bath");
export const Bell = makeIcon("Bell");
export const BellOff = makeIcon("BellOff");
export const BookOpenCheck = makeIcon("BookOpenCheck");
export const Bot = makeIcon("Bot");
export const Briefcase = makeIcon("Briefcase");
export const BriefcaseBusiness = makeIcon("BriefcaseBusiness");
export const Building2 = makeIcon("Building2");
export const Calendar = makeIcon("Calendar");
export const CalendarCheck2 = makeIcon("CalendarCheck2");
export const CalendarClock = makeIcon("CalendarClock");
export const CalendarDays = makeIcon("CalendarDays");
export const Camera = makeIcon("Camera");
export const CameraIcon = makeIcon("Camera");
export const Car = makeIcon("Car");
export const Check = makeIcon("Check");
export const CheckCircle = makeIcon("CheckCircle");
export const CheckCircle2 = makeIcon("CheckCircle2");
export const CheckSquare = makeIcon("CheckSquare");
export const ChefHat = makeIcon("ChefHat");
export const ChevronDown = makeIcon("ChevronDown");
export const ChevronRight = makeIcon("ChevronRight");
export const ChevronUp = makeIcon("ChevronUp");
export const Circle = makeIcon("Circle");
export const CircleCheck = makeIcon("CircleCheck");
export const CircleCheckBig = makeIcon("CircleCheckBig");
export const CircleDollarSign = makeIcon("CircleDollarSign");
export const CircleDot = makeIcon("CircleDot");
export const CircleHelp = makeIcon("CircleHelp");
export const CircleUserRound = makeIcon("CircleUserRound");
export const CircleX = makeIcon("CircleX");
export const ClipboardCheck = makeIcon("ClipboardCheck");
export const ClipboardList = makeIcon("ClipboardList");
export const Clock = makeIcon("Clock");
export const Clock3 = makeIcon("Clock3");
export const CloudUpload = makeIcon("CloudUpload");
export const Coins = makeIcon("Coins");
export const ContactRound = makeIcon("ContactRound");
export const Copy = makeIcon("Copy");
export const CreditCard = makeIcon("CreditCard");
export const DollarSign = makeIcon("DollarSign");
export const Edit2 = makeIcon("Edit2");
export const ExternalLink = makeIcon("ExternalLink");
export const Eye = makeIcon("Eye");
export const EyeOff = makeIcon("EyeOff");
export const FileImage = makeIcon("FileImage");
export const FileText = makeIcon("FileText");
export const FileWarning = makeIcon("FileWarning");
export const Files = makeIcon("Files");
export const Fingerprint = makeIcon("Fingerprint");
export const Globe = makeIcon("Globe");
export const Handshake = makeIcon("Handshake");
export const Headphones = makeIcon("Headphones");
export const Headset = makeIcon("Headset");
export const History = makeIcon("History");
export const Home = makeIcon("Home");
export const House = makeIcon("House");
export const IdCard = makeIcon("IdCard");
export const Image = makeIcon("Image");
export const ImageIcon = makeIcon("Image");
export const Images = makeIcon("Images");
export const IndianRupee = makeIcon("IndianRupee");
export const Info = makeIcon("Info");
export const KeyRound = makeIcon("KeyRound");
export const Lamp = makeIcon("Lamp");
export const Landmark = makeIcon("Landmark");
export const Lightbulb = makeIcon("Lightbulb");
export const Lock = makeIcon("Lock");
export const LockKeyhole = makeIcon("LockKeyhole");
export const LogOut = makeIcon("LogOut");
export const Mail = makeIcon("Mail");
export const MailCheck = makeIcon("MailCheck");
export const MapPin = makeIcon("MapPin");
export const MapPinned = makeIcon("MapPinned");
export const Megaphone = makeIcon("Megaphone");
export const MessageCircle = makeIcon("MessageCircle");
export const MessageSquareMore = makeIcon("MessageSquareMore");
export const MessageSquarePlus = makeIcon("MessageSquarePlus");
export const Minus = makeIcon("Minus");
export const MoreHorizontal = makeIcon("MoreHorizontal");
export const Navigation = makeIcon("Navigation");
export const PenLine = makeIcon("PenLine");
export const Pencil = makeIcon("Pencil");
export const PencilLine = makeIcon("PencilLine");
export const Percent = makeIcon("Percent");
export const PersonStanding = makeIcon("PersonStanding");
export const Phone = makeIcon("Phone");
export const PhoneCall = makeIcon("PhoneCall");
export const PiggyBank = makeIcon("PiggyBank");
export const Play = makeIcon("Play");
export const PlayCircle = makeIcon("PlayCircle");
export const Plus = makeIcon("Plus");
export const PlusCircle = makeIcon("PlusCircle");
export const Receipt = makeIcon("Receipt");
export const RefreshCw = makeIcon("RefreshCw");
export const RotateCcw = makeIcon("RotateCcw");
export const RotateCw = makeIcon("RotateCw");
export const Ruler = makeIcon("Ruler");
export const ScanLine = makeIcon("ScanLine");
export const Search = makeIcon("Search");
export const SearchX = makeIcon("SearchX");
export const Send = makeIcon("Send");
export const ServerCrash = makeIcon("ServerCrash");
export const Settings = makeIcon("Settings");
export const Shield = makeIcon("Shield");
export const ShieldAlert = makeIcon("ShieldAlert");
export const ShieldCheck = makeIcon("ShieldCheck");
export const SlidersHorizontal = makeIcon("SlidersHorizontal");
export const Square = makeIcon("Square");
export const SquarePlay = makeIcon("SquarePlay");
export const Star = makeIcon("Star");
export const Sun = makeIcon("Sun");
export const Ticket = makeIcon("Ticket");
export const Tractor = makeIcon("Tractor");
export const Trash2 = makeIcon("Trash2");
export const TrendingUp = makeIcon("TrendingUp");
export const TriangleAlert = makeIcon("TriangleAlert");
export const Upload = makeIcon("Upload");
export const User = makeIcon("User");
export const UserRound = makeIcon("UserRound");
export const UserRoundCheck = makeIcon("UserRoundCheck");
export const UserRoundX = makeIcon("UserRoundX");
export const Users = makeIcon("Users");
export const UsersRound = makeIcon("UsersRound");
export const VenusAndMars = makeIcon("VenusAndMars");
export const Vote = makeIcon("Vote");
export const Wallet = makeIcon("Wallet");
export const WalletCards = makeIcon("WalletCards");
export const WifiOff = makeIcon("WifiOff");
export const X = makeIcon("X");
export const XCircle = makeIcon("XCircle");
export const Zap = makeIcon("Zap");

export const Ionicons = ({ name, size = 24, color = "#111827", style, ...props }) => (
  <HugeIcon iconName={String(name || "").split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("")} size={size} color={color} style={style} {...props} />
);

export const Lucide = ({ name, size = 24, color = "#111827", style, ...props }) => (
  <HugeIcon iconName={String(name || "").split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("")} size={size} color={color} style={style} {...props} />
);

export const MaterialDesignIcons = ({ name, size = 24, color = "#111827", style, ...props }) => (
  <HugeIcon iconName={String(name || "").split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("")} size={size} color={color} style={style} {...props} />
);

export const MaterialIcons = ({ name, size = 24, color = "#111827", style, ...props }) => (
  <HugeIcon iconName={String(name || "").split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("")} size={size} color={color} style={style} {...props} />
);

export const Octicons = ({ name, size = 24, color = "#111827", style, ...props }) => (
  <HugeIcon iconName={String(name || "").split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("")} size={size} color={color} style={style} {...props} />
);

export default HugeIcon;

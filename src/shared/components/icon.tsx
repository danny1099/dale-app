import { cn } from "@/shared/utils";

interface Props {
  name: IconName;
  className?: string;
}

export const Icon = ({ name, className = "h-4 w-4" }: Props) => {
  return (
    <svg className={cn("bi", className)} fill="currentColor">
      <use xlinkHref={`/images/img-icons-sprite.svg#${iconName[name]}`} />
    </svg>
  );
};

export const iconName = {
  add: "plus",
  archive: "archive",
  arrow_down: "arrow-down",
  arrow_left: "arrow-left",
  arrow_right: "arrow-right",
  arrow_up: "arrow-up",
  bell: "bell",
  booK: "journal",
  calendar: "calendar4-event",
  camera: "camera",
  car: "car-front",
  check: "check2",
  chevron_down: "chevron-down",
  chevron_expand: "chevron-expand",
  chevron_left: "chevron-left",
  chevron_right: "chevron-right",
  chevron_up: "chevron-up",
  circle_check: "check2-circle",
  circle_dashed: "dash-circle-dotted",
  circle_dot: "record-circle",
  circle: "circle",
  close: "x",
  code: "code-slash",
  color: "droplet",
  delete: "trash2",
  description: "text-indent-left",
  dot: "dot",
  download: "download",
  edit: "pencil",
  email: "envelope",
  eye_close: "eye-slash",
  eye_open: "eye",
  favorite_fill: "heart-fill",
  favorite: "heart",
  flag_fill: "flag-fill",
  flag: "flag",
  food: "fork-knife",
  google: "google",
  hobbies: "controller",
  home: "house",
  ia: "stars",
  in_progress: "pencil-square",
  info: "info-lg",
  kanban: "kanban",
  list: "view-list",
  logOut: "box-arrow-left",
  loading: "hourglass",
  menu: "list",
  microsoft: "microsoft",
  minus: "minus-lg",
  moon: "moon",
  options: "three-dots-vertical",
  password: "lock",
  pending: "clock",
  person: "person",
  personal: "person-workspace",
  pin: "pin",
  refresh: "arrow-clockwise",
  save: "save2",
  search: "search",
  settings: "gear",
  share: "share",
  sidebar: "layout-sidebar-reverse",
  square: "square-fill",
  star: "star-fill",
  study: "journal-bookmark",
  sun: "sun",
  system: "laptop",
  table: "table",
  tag: "bookmark",
  translate: "translate",
  trips: "geo-alt",
  un_pin: "pin-angle",
  upload: "upload",
  warning: "exclamation-triangle",
  work: "buildings",
  workspace: "collection",
};

export type IconName = keyof typeof iconName;

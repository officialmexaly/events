import type {
  ButtonHTMLAttributes,
  ComponentType,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  TdHTMLAttributes,
  ThHTMLAttributes } from
'react';

/**
 * Hand-written ambient types for the vendored, pre-bundled (minified,
 * un-typed) design-system library re-exported by components/ui/*.tsx.
 * The original Vite build never type-checked on `vite build` (esbuild
 * strips types without checking them), so this gap was invisible until
 * the Next.js production build's TypeScript pass caught it. Most exports
 * are typed as a permissive component accepting arbitrary props — this
 * isn't meant to model the real API surface, just to stop tsc treating
 * these as errors while keeping type-checking meaningful everywhere else.
 * The handful of components actually used in this app (Badge, Button,
 * Input, Tabs*, Dialog*) get a more precise HTML-attribute-based type so
 * inline event handlers (onChange/onClick/etc.) still get real inference
 * instead of implicit-any.
 */
type VariantProps = { variant?: string; size?: string; asChild?: boolean };
type DialogRootProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
};
type TabsRootProps = {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  children?: ReactNode;
};
type TabsTriggerProps = HTMLAttributes<HTMLButtonElement> & { value: string };
type TabsContentProps = HTMLAttributes<HTMLDivElement> & { value: string };
type SelectRootProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children?: ReactNode;
};
type SelectItemProps = HTMLAttributes<HTMLDivElement> & { value: string };
type SelectValueProps = { placeholder?: string; className?: string };
export const Accordion: ComponentType<any>;
export const AccordionContent: ComponentType<any>;
export const AccordionItem: ComponentType<any>;
export const AccordionTrigger: ComponentType<any>;
export const Alert: ComponentType<any>;
export const AlertDescription: ComponentType<any>;
export const AlertDialog: ComponentType<any>;
export const AlertDialogAction: ComponentType<any>;
export const AlertDialogCancel: ComponentType<any>;
export const AlertDialogContent: ComponentType<any>;
export const AlertDialogDescription: ComponentType<any>;
export const AlertDialogFooter: ComponentType<any>;
export const AlertDialogHeader: ComponentType<any>;
export const AlertDialogTitle: ComponentType<any>;
export const AlertDialogTrigger: ComponentType<any>;
export const AlertTitle: ComponentType<any>;
export const AspectRatio: ComponentType<any>;
export const Avatar: ComponentType<any>;
export const AvatarBadge: ComponentType<any>;
export const AvatarFallback: ComponentType<any>;
export const AvatarGroup: ComponentType<any>;
export const AvatarGroupCount: ComponentType<any>;
export const AvatarImage: ComponentType<any>;
export const Badge: ComponentType<HTMLAttributes<HTMLSpanElement> & VariantProps>;
export const Breadcrumb: ComponentType<any>;
export const BreadcrumbEllipsis: ComponentType<any>;
export const BreadcrumbItem: ComponentType<any>;
export const BreadcrumbLink: ComponentType<any>;
export const BreadcrumbList: ComponentType<any>;
export const BreadcrumbPage: ComponentType<any>;
export const BreadcrumbSeparator: ComponentType<any>;
export const Button: ComponentType<ButtonHTMLAttributes<HTMLButtonElement> & VariantProps>;
export const ButtonGroup: ComponentType<any>;
export const Calendar: ComponentType<any>;
export const Card: ComponentType<any>;
export const CardContent: ComponentType<any>;
export const CardDescription: ComponentType<any>;
export const CardFooter: ComponentType<any>;
export const CardHeader: ComponentType<any>;
export const CardTitle: ComponentType<any>;
export const Carousel: ComponentType<any>;
export const CarouselContent: ComponentType<any>;
export const CarouselItem: ComponentType<any>;
export const CarouselNext: ComponentType<any>;
export const CarouselPrevious: ComponentType<any>;
export const Chart: ComponentType<any>;
export const ChartContainer: ComponentType<any>;
export const ChartTooltipContent: ComponentType<any>;
export const Checkbox: ComponentType<any>;
export const Collapsible: ComponentType<any>;
export const CollapsibleContent: ComponentType<any>;
export const CollapsibleTrigger: ComponentType<any>;
export const Command: ComponentType<any>;
export const CommandGroup: ComponentType<any>;
export const CommandInput: ComponentType<any>;
export const CommandItem: ComponentType<any>;
export const CommandList: ComponentType<any>;
export const CommandSeparator: ComponentType<any>;
export const ContextMenu: ComponentType<any>;
export const ContextMenuContent: ComponentType<any>;
export const ContextMenuItem: ComponentType<any>;
export const ContextMenuSeparator: ComponentType<any>;
export const ContextMenuShortcut: ComponentType<any>;
export const ContextMenuTrigger: ComponentType<any>;
export const CSwitch: ComponentType<any>;
export const Dialog: ComponentType<DialogRootProps>;
export const DialogContent: ComponentType<HTMLAttributes<HTMLDivElement>>;
export const DialogDescription: ComponentType<HTMLAttributes<HTMLDivElement>>;
export const DialogFooter: ComponentType<any>;
export const DialogHeader: ComponentType<HTMLAttributes<HTMLDivElement>>;
export const DialogTitle: ComponentType<HTMLAttributes<HTMLHeadingElement>>;
export const DialogTrigger: ComponentType<HTMLAttributes<HTMLElement> & { asChild?: boolean }>;
export const Drawer: ComponentType<any>;
export const DrawerClose: ComponentType<any>;
export const DrawerContent: ComponentType<any>;
export const DrawerDescription: ComponentType<any>;
export const DrawerFooter: ComponentType<any>;
export const DrawerHeader: ComponentType<any>;
export const DrawerTitle: ComponentType<any>;
export const DrawerTrigger: ComponentType<any>;
export const DropdownMenu: ComponentType<any>;
export const DropdownMenuContent: ComponentType<any>;
export const DropdownMenuItem: ComponentType<any>;
export const DropdownMenuLabel: ComponentType<any>;
export const DropdownMenuSeparator: ComponentType<any>;
export const DropdownMenuShortcut: ComponentType<any>;
export const DropdownMenuTrigger: ComponentType<any>;
export const Field: ComponentType<any>;
export const FieldDescription: ComponentType<any>;
export const FieldError: ComponentType<any>;
export const FieldGroup: ComponentType<any>;
export const FieldLabel: ComponentType<any>;
export const HoverCard: ComponentType<any>;
export const HoverCardContent: ComponentType<any>;
export const HoverCardTrigger: ComponentType<any>;
export const Input: ComponentType<InputHTMLAttributes<HTMLInputElement>>;
export const InputGroup: ComponentType<any>;
export const InputGroupAddon: ComponentType<any>;
export const InputGroupInput: ComponentType<any>;
export const InputOTP: ComponentType<any>;
export const InputOTPGroup: ComponentType<any>;
export const InputOTPSeparator: ComponentType<any>;
export const InputOTPSlot: ComponentType<any>;
export const Label: ComponentType<any>;
export const Menubar: ComponentType<any>;
export const MenubarContent: ComponentType<any>;
export const MenubarItem: ComponentType<any>;
export const MenubarMenu: ComponentType<any>;
export const MenubarSeparator: ComponentType<any>;
export const MenubarShortcut: ComponentType<any>;
export const MenubarTrigger: ComponentType<any>;
export const NavigationMenu: ComponentType<any>;
export const NavigationMenuContent: ComponentType<any>;
export const NavigationMenuItem: ComponentType<any>;
export const NavigationMenuLink: ComponentType<any>;
export const NavigationMenuList: ComponentType<any>;
export const NavigationMenuTrigger: ComponentType<any>;
export const Pagination: ComponentType<any>;
export const PaginationContent: ComponentType<any>;
export const PaginationEllipsis: ComponentType<any>;
export const PaginationItem: ComponentType<any>;
export const PaginationLink: ComponentType<any>;
export const PaginationNext: ComponentType<any>;
export const PaginationPrevious: ComponentType<any>;
export const Popover: ComponentType<any>;
export const PopoverContent: ComponentType<any>;
export const PopoverDescription: ComponentType<any>;
export const PopoverHeader: ComponentType<any>;
export const PopoverTitle: ComponentType<any>;
export const PopoverTrigger: ComponentType<any>;
export const Progress: ComponentType<any>;
export const RadioGroup: ComponentType<any>;
export const RadioGroupItem: ComponentType<any>;
export const Resizable: ComponentType<any>;
export const ResizableHandle: ComponentType<any>;
export const ResizablePanel: ComponentType<any>;
export const ResizablePanelGroup: ComponentType<any>;
export const ScrollArea: ComponentType<any>;
export const Select: ComponentType<SelectRootProps>;
export const SelectContent: ComponentType<HTMLAttributes<HTMLDivElement>>;
export const SelectGroup: ComponentType<HTMLAttributes<HTMLDivElement>>;
export const SelectItem: ComponentType<SelectItemProps>;
export const SelectLabel: ComponentType<HTMLAttributes<HTMLDivElement>>;
export const SelectTrigger: ComponentType<HTMLAttributes<HTMLButtonElement>>;
export const SelectValue: ComponentType<SelectValueProps>;
export const Separator: ComponentType<any>;
export const Sheet: ComponentType<any>;
export const SheetContent: ComponentType<any>;
export const SheetDescription: ComponentType<any>;
export const SheetFooter: ComponentType<any>;
export const SheetHeader: ComponentType<any>;
export const SheetTitle: ComponentType<any>;
export const SheetTrigger: ComponentType<any>;
export const Sidebar: ComponentType<any>;
export const SidebarContent: ComponentType<any>;
export const SidebarFooter: ComponentType<any>;
export const SidebarGroup: ComponentType<any>;
export const SidebarGroupContent: ComponentType<any>;
export const SidebarGroupLabel: ComponentType<any>;
export const SidebarHeader: ComponentType<any>;
export const SidebarInset: ComponentType<any>;
export const SidebarMenu: ComponentType<any>;
export const SidebarMenuBadge: ComponentType<any>;
export const SidebarMenuButton: ComponentType<any>;
export const SidebarMenuItem: ComponentType<any>;
export const SidebarProvider: ComponentType<any>;
export const SidebarSeparator: ComponentType<any>;
export const SidebarTrigger: ComponentType<any>;
export const Skeleton: ComponentType<any>;
export const Slider: ComponentType<any>;
export const Sonner: ComponentType<any>;
export const Spinner: ComponentType<any>;
export const Switch: ComponentType<any>;
export const Table: ComponentType<HTMLAttributes<HTMLTableElement>>;
export const TableBody: ComponentType<HTMLAttributes<HTMLTableSectionElement>>;
export const TableCaption: ComponentType<HTMLAttributes<HTMLTableCaptionElement>>;
export const TableCell: ComponentType<TdHTMLAttributes<HTMLTableCellElement>>;
export const TableHead: ComponentType<ThHTMLAttributes<HTMLTableCellElement>>;
export const TableHeader: ComponentType<HTMLAttributes<HTMLTableSectionElement>>;
export const TableRow: ComponentType<HTMLAttributes<HTMLTableRowElement>>;
export const Tabs: ComponentType<TabsRootProps>;
export const TabsContent: ComponentType<TabsContentProps>;
export const TabsList: ComponentType<HTMLAttributes<HTMLDivElement> & VariantProps>;
export const TabsTrigger: ComponentType<TabsTriggerProps>;
export const Textarea: ComponentType<any>;
export const Toaster: ComponentType<any>;
export const ToggleGroup: ComponentType<any>;
export const ToggleGroupItem: ComponentType<any>;
export const Tooltip: ComponentType<any>;
export const TooltipContent: ComponentType<any>;
export const TooltipProvider: ComponentType<any>;
export const TooltipTrigger: ComponentType<any>;

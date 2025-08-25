"use client";
import { useState } from "react";
import { useIsMobile } from "@/shared/hooks";
import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/shared/components/drawer";

interface Props {
  children: React.ReactNode;
  title?: string;
  description?: string;
  cancel?: string;
  trigger: React.ReactNode;
}

/* prettier-ignore */
export const Modal = ({ children, title, description, trigger, cancel }: Props) => {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);

  if (!isMobile) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          {trigger}
        </DialogTrigger>
        <DialogContent>
          {title && (
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
              {description && <DialogDescription>{description}</DialogDescription>}
            </DialogHeader>
          )}
          <div className="h-full py-1">{children}</div>
          {cancel && (
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" className="w-full justify-center -mt-5">{cancel}</Button>
              </DialogClose>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        {trigger}
      </DrawerTrigger>
      <DrawerContent>
        {title && (
          <DrawerHeader className="text-left">
            <DrawerTitle>{title}</DrawerTitle>
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>
        )}
        <div className="h-auto py-2 px-4">{children}</div>
        <DrawerFooter className="pt-0.5">
          <DrawerClose asChild>
            <Button variant="outline" className="w-full justify-center -mt-2">{cancel || "Cancel"}</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

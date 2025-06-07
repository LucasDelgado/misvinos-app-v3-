"use client";

import { Wine, LogOut, Settings } from "lucide-react";
import { ThemeToggle } from "../theme-toggle";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ConfigModal } from "./configModal";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import * as Portal from "@radix-ui/react-portal";

export const Header = () => {
  const { user, signOut, isAuthenticated } = useAuth();
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, right: 0 });
  const router = useRouter();
  const pathname = usePathname();

  const userName = user?.email?.split("@")[0] || "Usuario";

  const handleTitleClick = () => {
    if (pathname === "/dashboard") return;
    router.push(isAuthenticated ? "/dashboard" : "/");
  };

  useEffect(() => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setMenuPosition({
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right,
      });
    }
  }, [isOpen]);

  // Manejar click fuera del menú
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    // Manejar tecla ESC
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscKey);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [isOpen]);

  const menuItems = [
    {
      icon: <Settings className="mr-2 h-4 w-4" />,
      label: "Configuración",
      onClick: () => setIsSettingsModalOpen(true),
    },
    {
      icon: <LogOut className="mr-2 h-4 w-4" />,
      label: "Cerrar sesión",
      onClick: signOut,
    },
  ];

  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700 transition-colors fixed top-0 left-0 right-0 z-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={handleTitleClick}
            >
              <div className="bg-purple-600 p-2 rounded-lg">
                <Wine className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                MisVinos
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <ThemeToggle />

              {/* User Menu Dropdown */}
              {isAuthenticated && (
                <div className="relative">
                  <Button
                    ref={buttonRef}
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full"
                    onClick={() => setIsOpen(!isOpen)}
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src="/profile-default.png?height=32&width=32"
                        alt={userName}
                      />
                      <AvatarFallback className="dark:bg-gray-700 dark:text-white">
                        {user?.email?.substring(0, 2).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>

                  <AnimatePresence>
                    {isOpen && (
                      <Portal.Root>
                        <motion.div
                          ref={menuRef}
                          initial={{ opacity: 0, scale: 0.95, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -10 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          style={{
                            position: "fixed",
                            top: menuPosition.top,
                            right: menuPosition.right,
                            zIndex: 1000,
                          }}
                          className="w-56 p-2 bg-white dark:bg-gray-800 rounded-md shadow-lg border dark:border-gray-700"
                        >
                          <div className="flex flex-col space-y-1 px-2 py-1.5">
                            <p className="text-xs text-muted-foreground">
                              {user?.email}
                            </p>
                          </div>
                          <div className="h-px bg-gray-200 dark:bg-gray-700 my-1" />
                          {menuItems.map((item, index) => (
                            <div key={index}>
                              <motion.button
                                className="w-full flex items-center px-2 py-1.5 text-sm rounded-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                onClick={() => {
                                  setIsOpen(false);
                                  item.onClick();
                                }}
                                whileHover={{ x: 2 }}
                                transition={{ duration: 0.1 }}
                              >
                                {item.icon}
                                <span>{item.label}</span>
                              </motion.button>
                              {index < menuItems.length - 1 && (
                                <div className="h-px bg-gray-200 dark:bg-gray-700 my-1" />
                              )}
                            </div>
                          ))}
                        </motion.div>
                      </Portal.Root>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <ConfigModal
        isSettingsModalOpen={isSettingsModalOpen}
        setIsSettingsModalOpen={setIsSettingsModalOpen}
      />
    </>
  );
};

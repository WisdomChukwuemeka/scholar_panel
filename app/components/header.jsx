"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NotificationAPI } from "../services/api";
import { ProfileAPI } from "../services/api";
import { AuthAPI } from "../services/api";

/*
  Header — Journivo "Paper & Ink" restyle (2026-12-01)
  One clean white sticky bar (logo, nav, actions) on warm paper.
  Ink text, rust hover underlines. Mobile menu is a full-width panel
  under the bar (never a floating w-fit box), so it fits every phone.
  Auth, notifications and profile logic are unchanged from before.
*/

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggin, setIsLoggin] = useState(false);
  const [role, setRole] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isPublicationsOpen, setIsPublicationsOpen] = useState(false);
  const [isConferencesOpen, setIsConferencesOpen] = useState(false);
  const [isGuidelinesOpen, setIsGuidelinesOpen] = useState(false);
  const [isMarkingRead, setIsMarkingRead] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  const router = useRouter();

  // ✅ Check user authentication and role
  useEffect(() => {
    const updateAuthState = () => {
      const storedRole = localStorage.getItem("role");
      setIsLoggin(!!storedRole);
      setRole(storedRole?.trim().toLowerCase() || "");
    };

    updateAuthState();
    window.addEventListener("authChange", updateAuthState);

    return () => {
      window.removeEventListener("authChange", updateAuthState);
    };
  }, []);

  useEffect(() => {
    setHydrated(true);
  }, []);

  // ✅ Fetch notifications without flicker
  useEffect(() => {
    if (!isLoggin || isMarkingRead) return;

    const fetchNotifications = async () => {
      try {
        const res = await NotificationAPI.listUnread();
        const unread = (res.data.results || res.data || []).filter(
          (n) => !n.is_read
        );

        const isTaskNotification = (n) => {
          return (
            n.type === "task" ||
            n.related_task ||
            n.message.toLowerCase().includes("task")
          );
        };

        let filtered = unread;

        if (role !== "editor") {
          filtered = unread.filter((n) => !isTaskNotification(n));
        }

        setNotifications(filtered);
        setUnreadCount(filtered.length);
      } catch (error) {
        if (error.response?.status === 401 || error.response?.status === 403) {
          localStorage.removeItem("role");
          window.dispatchEvent(new Event("authChange"));
          setIsLoggin(false);
          setRole("");
          router.push("/login");
        }
      }
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, [isLoggin, isMarkingRead, role, router]);

  useEffect(() => {
    const loadProfile = async () => {
      if (!isLoggin) return;
      const res = await ProfileAPI.list();
      const profiles = res.data.results;
      setProfileImage(profiles?.[0]?.profile_image || null);
    };

    loadProfile();

    window.addEventListener("profileUpdated", loadProfile);
    return () => window.removeEventListener("profileUpdated", loadProfile);
  }, [isLoggin]);

  // ✅ Handle click on notification item
  const handleNotificationClick = async (notification) => {
    try {
      setIsMarkingRead(true);
      await NotificationAPI.markRead(notification.id);

      // Remove from current list immediately
      setNotifications((prev) => prev.filter((n) => n.id !== notification.id));
      setUnreadCount((prev) => Math.max(prev - 1, 0));

      router.push(
        notification.related_publication
          ? `/publications/${notification.related_publication}`
          : notification.related_task
          ? `/tasks/${notification.related_task}`
          : "/tasks" // Default fallback for task notifications without ID
      );
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
      setIsMarkingRead(false);
    }
  };

  // ✅ Logout
  const handleLogout = async () => {
    await AuthAPI.logout();

    localStorage.removeItem("role");
    window.dispatchEvent(new Event("authChange"));

    router.push("/login");
  };

  // ✅ Menu toggles
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsPublicationsOpen(false);
    setIsConferencesOpen(false);
    setIsGuidelinesOpen(false);
  };

  const toggleNotifications = () => setIsNotificationOpen(!isNotificationOpen);
  const togglePublications = () => {
    setIsPublicationsOpen(!isPublicationsOpen);
    setIsConferencesOpen(false);
    setIsGuidelinesOpen(false);
  };
  const toggleConferences = () => {
    setIsConferencesOpen(!isConferencesOpen);
    setIsPublicationsOpen(false);
    setIsGuidelinesOpen(false);
  };
  const toggleGuidelines = () => {
    setIsGuidelinesOpen(!isGuidelinesOpen);
    setIsPublicationsOpen(false);
    setIsConferencesOpen(false);
  };

  if (!hydrated) return null;

  const dropdownClass =
    "absolute top-full left-0 mt-2 w-56 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#E3DACB] bg-white shadow-xl shadow-[#1C1A16]/10 z-10";
  const dropdownItem =
    "block px-4 py-2.5 text-sm text-[#1C1A16] hover:bg-[#FAF8F3] hover:text-[#9C3B22] cursor-pointer";

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3DACB] bg-white/95 backdrop-blur">
      <div className="wrap flex items-center justify-between gap-3 py-3">
        <Link href="/" className="shrink-0" aria-label="Journivo home">
          <Image
            src="/logo/logo.png"
            alt="Journivo logo"
            width={150}
            height={100}
            priority
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden min-w-0 flex-1 items-center justify-center xl:flex" aria-label="Main navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] font-medium text-[#1C1A16]">
            <Link href="/"><li className="li-hover">Home</li></Link>
            <Link href="/about"><li className="li-hover">About</li></Link>
            <Link href="/publications/list"><li className="li-hover">Publications</li></Link>

            {/* Conferences Dropdown */}
            <li className="relative">
              <button className="li-hover flex items-center" onClick={toggleConferences} aria-expanded={isConferencesOpen}>
                Conferences{" "}
                <i className={`bi bi-chevron-${isConferencesOpen ? "up" : "down"} ml-1 text-sm`}></i>
              </button>
              <AnimatePresence>
                {isConferencesOpen && (
                  <motion.div
                    className={dropdownClass}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ul className="py-2">
                      <Link href="/conference/upcoming"><li className={dropdownItem}>Upcoming Conferences</li></Link>
                      <Link href="/conference/past"><li className={dropdownItem}>Past Conferences</li></Link>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <Link href="/contact"><li className="li-hover">Contact</li></Link>

            {/* Guidelines Dropdown */}
            <li className="relative">
              <button className="li-hover flex items-center" onClick={toggleGuidelines} aria-expanded={isGuidelinesOpen}>
                Guidelines{" "}
                <i className={`bi bi-chevron-${isGuidelinesOpen ? "up" : "down"} ml-1 text-sm`}></i>
              </button>
              <AnimatePresence>
                {isGuidelinesOpen && (
                  <motion.div
                    className={dropdownClass}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ul className="py-2">
                      <Link href="/guidelines/author"><li className={dropdownItem}>For Authors</li></Link>
                      <Link href="/guidelines/reviewers"><li className={dropdownItem}>For Reviewers</li></Link>
                      <Link href="/guidelines/editors"><li className={dropdownItem}>For Editors</li></Link>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <Link href="/our-services"><li className="li-hover">Services</li></Link>
            <Link href="/resources"><li className="li-hover">Resources</li></Link>
          </ul>
        </nav>

        {/* Right Section */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden text-right text-xs leading-tight text-[#5B5344] 2xl:block">
            <a href="mailto:wisdomchukwuemeka97@gmail.com" className="block font-semibold text-[#1C1A16] hover:text-[#9C3B22]">wisdomchukwuemeka97@gmail.com</a>
            <a href="tel:+2349059987650" className="block hover:text-[#9C3B22]">+234 905 998 7650</a>
          </div>

          {isLoggin && (
            <div className="hidden md:flex">
              <Link href="/profile">
                <div className="relative inline-block">
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="h-9 w-9 rounded-full object-cover ring-2 ring-[#E3DACB]" />
                  ) : (
                    <i className="bi bi-person-circle text-2xl text-[#1C1A16]"></i>
                  )}
                  <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-500"></div>
                </div>
              </Link>
            </div>
          )}

          {/* 🔔 Notifications */}
          <div className="relative flex cursor-pointer items-center" onClick={toggleNotifications} role="button" aria-label="Notifications">
            <i className="bi bi-bell text-2xl text-[#1C1A16]"></i>
            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.span
                  key={unreadCount}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute -top-1 -right-1 rounded-full bg-[#9C3B22] px-1.5 text-xs font-bold text-white"
                >
                  {unreadCount}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Role-specific Buttons */}
          {role === "editor" ? (
            <Link href="/dashboard">
              <button className="btn btn-pine inline-flex px-3 py-2 text-xs sm:px-4 sm:text-sm">Dashboard</button>
            </Link>
          ) : (
            <Link href="/publications/create">
              <button className="btn btn-primary inline-flex px-3 py-2 text-xs sm:px-4 sm:text-sm">Submit Article</button>
            </Link>
          )}

          {isLoggin ? (
            <button className="btn btn-outline hidden px-4 py-2 text-sm xl:inline-flex" onClick={handleLogout}>Logout</button>
          ) : (
            <Link href="/login"><button className="btn btn-outline hidden px-4 py-2 text-sm xl:inline-flex">Login</button></Link>
          )}

          {/* Mobile Menu Toggle */}
          <button className="cursor-pointer text-[#1C1A16] xl:hidden" onClick={toggleMenu} aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen}>
            {isMenuOpen ? (
              <i className="bi bi-x-lg text-2xl"></i>
            ) : (
              <i className="bi bi-list text-2xl"></i>
            )}
          </button>
        </div>
      </div>

      {/* 🔔 Notification Dropdown — fits the screen, never overflows */}
      <AnimatePresence>
        {isNotificationOpen && (
          <motion.div
            className="absolute right-3 left-3 z-50 mt-1 rounded-2xl border border-[#E3DACB] bg-white shadow-xl shadow-[#1C1A16]/10 sm:left-auto sm:w-96"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <div className="p-4">
              <h3 className="text-lg font-semibold text-[#1C1A16]">Notifications</h3>
              {notifications.length > 0 ? (
                <ul className="mt-2 max-h-80 space-y-2 overflow-y-auto">
                  {notifications.map((notification) => (
                    <li
                      key={notification.id}
                      className="cursor-pointer rounded-xl bg-[#FAF8F3] p-3 hover:bg-[#F0EAE0]"
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <p className="text-sm text-[#1C1A16]">{notification.message}</p>
                      <p className="text-xs text-[#5B5344]">
                        {new Date(notification.created_at).toLocaleString("en-US", {
                          timeZone: "Africa/Lagos",
                          hour12: true,
                          hour: "numeric",
                          minute: "numeric",
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-[#5B5344]">No new notifications</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 📱 Mobile Menu — full-width panel under the header */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[#E3DACB] bg-white xl:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            aria-label="Mobile navigation"
          >
            <ul className="wrap flex flex-col gap-1 py-4 text-base font-medium text-[#1C1A16]">
              <Link href="/" onClick={toggleMenu}><li className="rounded-xl px-4 py-3 hover:bg-[#FAF8F3]">Home</li></Link>
              <Link href="/about" onClick={toggleMenu}><li className="rounded-xl px-4 py-3 hover:bg-[#FAF8F3]">About</li></Link>
              <Link href="/publications/list" onClick={toggleMenu}><li className="rounded-xl px-4 py-3 hover:bg-[#FAF8F3]">Publications</li></Link>

              <li>
                <button
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 hover:bg-[#FAF8F3]"
                  onClick={toggleConferences}
                  aria-expanded={isConferencesOpen}
                >
                  Conferences
                  <i className={`bi bi-chevron-${isConferencesOpen ? "up" : "down"} text-sm`}></i>
                </button>
                {isConferencesOpen && (
                  <ul className="ml-4 border-l-2 border-[#E3DACB] pl-4">
                    <Link href="/conference/upcoming" onClick={toggleMenu}><li className="rounded-xl px-4 py-2.5 hover:bg-[#FAF8F3]">Upcoming Conferences</li></Link>
                    <Link href="/conference/past" onClick={toggleMenu}><li className="rounded-xl px-4 py-2.5 hover:bg-[#FAF8F3]">Past Conferences</li></Link>
                  </ul>
                )}
              </li>

              <Link href="/contact" onClick={toggleMenu}><li className="rounded-xl px-4 py-3 hover:bg-[#FAF8F3]">Contact</li></Link>

              <li>
                <button
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 hover:bg-[#FAF8F3]"
                  onClick={toggleGuidelines}
                  aria-expanded={isGuidelinesOpen}
                >
                  Guidelines
                  <i className={`bi bi-chevron-${isGuidelinesOpen ? "up" : "down"} text-sm`}></i>
                </button>
                {isGuidelinesOpen && (
                  <ul className="ml-4 border-l-2 border-[#E3DACB] pl-4">
                    <Link href="/guidelines/author" onClick={toggleMenu}><li className="rounded-xl px-4 py-2.5 hover:bg-[#FAF8F3]">For Authors</li></Link>
                    <Link href="/guidelines/reviewers" onClick={toggleMenu}><li className="rounded-xl px-4 py-2.5 hover:bg-[#FAF8F3]">For Reviewers</li></Link>
                    <Link href="/guidelines/editors" onClick={toggleMenu}><li className="rounded-xl px-4 py-2.5 hover:bg-[#FAF8F3]">For Editors</li></Link>
                  </ul>
                )}
              </li>

              <Link href="/our-services" onClick={toggleMenu}><li className="rounded-xl px-4 py-3 hover:bg-[#FAF8F3]">Services</li></Link>
              <Link href="/resources" onClick={toggleMenu}><li className="rounded-xl px-4 py-3 hover:bg-[#FAF8F3]">Resources</li></Link>
              {isLoggin && (
                <Link href="/payment/history" onClick={toggleMenu}><li className="rounded-xl px-4 py-3 hover:bg-[#FAF8F3]">Payment History</li></Link>
              )}
              {isLoggin && role === "editor" && (
                <Link href="/tasks" onClick={toggleMenu}><li className="rounded-xl px-4 py-3 hover:bg-[#FAF8F3]">Tasks</li></Link>
              )}

              <li className="pt-3">
                {role === "editor" ? (
                  <Link href="/dashboard" onClick={toggleMenu}>
                    <span className="btn btn-pine w-full px-4 py-3">Dashboard</span>
                  </Link>
                ) : (
                  <Link href="/publications/create" onClick={toggleMenu}>
                    <span className="btn btn-primary w-full px-4 py-3">Submit Article</span>
                  </Link>
                )}
              </li>
              <li className="pt-2">
                {isLoggin ? (
                  <button className="btn btn-outline w-full px-4 py-3" onClick={() => { toggleMenu(); handleLogout(); }}>Logout</button>
                ) : (
                  <Link href="/login" onClick={toggleMenu}>
                    <span className="btn btn-outline w-full px-4 py-3">Login</span>
                  </Link>
                )}
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

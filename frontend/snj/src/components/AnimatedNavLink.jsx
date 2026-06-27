import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export default function AnimatedNavLink({ to, children }) {
  return (
    <motion.div whileHover={{ scale: 1.13 }} whileTap={{ scale: 0.92 }} style={{ display: "inline-block" }}>
      <NavLink to={to}>{children}</NavLink>
    </motion.div>
  );
}

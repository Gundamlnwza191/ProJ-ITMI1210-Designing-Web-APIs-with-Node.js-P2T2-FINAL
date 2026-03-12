function ownerOnly(req, res, next) {

    // ถ้ายังไม่ได้ login
    if (!req.session.user) {
        return res.redirect("/auth/login")
    }

    // ถ้า role ไม่ใช่ owner
    if (req.session.user.role !== "owner") {
        return res.redirect("/auth/index")
    }

    // ถ้าเป็น owner ให้ไปหน้าต่อไป
    next()
}

module.exports = ownerOnly

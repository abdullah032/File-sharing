import upload from "../../middleware/multer.middleware.js";
export default function postHandler(req, res) {
  try {
    upload.array("files")(req, res, (err) => {
      if (err) {
        return res.render("pages/fileSharing", {
          message: err.message,
          error: true,
        });
      }
      return res.render("pages/fileSharing", {
        message: "Files successfully uploaded!",
        error: false,
      });
    });
  } catch (error) {
    res
      .status(500)
      .render("pages/fileSharing", { message: "Internal Issue", error: true });
  }
}

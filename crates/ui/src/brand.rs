//! RustSteam's pixel-art logo and app icon.
//!
//! - `assets/ruststeam.svg`: the mark (a rusty gear letting off steam) in
//!   greys on transparent, drawn tinted with the theme's text color.
//! - `assets/ruststeam-icon.svg`: the full-color icon, the mark on a dark
//!   pixel tile.
//!
//! Both are 32 × 32 pixel grids drawn with `shape-rendering="crispEdges"`, so
//! they stay sharp-edged pixel art at every size.

/// The RustSteam mark: greys on transparent, drawn tinted by [`crate::widgets::logo`].
pub const LOGO_SVG: &[u8] = include_bytes!("../assets/ruststeam.svg");

/// The full-color app icon.
pub const ICON_SVG: &[u8] = include_bytes!("../assets/ruststeam-icon.svg");

/// Image URI egui caches the logo under (`.svg`, so it's rendered sharp at
/// every size it's shown at).
pub const LOGO_URI: &str = "bytes://ruststeam-logo.svg";

/// RGBA pixels of the app icon at `size` × `size`.
pub fn icon_rgba(size: u32) -> Vec<u8> {
    use resvg::tiny_skia::{Pixmap, Transform};
    let Some(mut pixmap) = Pixmap::new(size, size) else { return vec![0; (size * size * 4) as usize] };

    if let Ok(tree) = resvg::usvg::Tree::from_data(ICON_SVG, &resvg::usvg::Options::default()) {
        let scale = size as f32 / tree.size().width().max(tree.size().height());
        resvg::render(&tree, Transform::from_scale(scale, scale), &mut pixmap.as_mut());
    }

    // Straight (not premultiplied) RGBA, as window and tray icons expect.
    pixmap.pixels().iter().flat_map(|p| {
        let c = p.demultiply();
        [c.red(), c.green(), c.blue(), c.alpha()]
    }).collect()
}

/// The app icon for a window.
pub fn window_icon(size: u32) -> egui::IconData {
    egui::IconData { rgba: icon_rgba(size), width: size, height: size }
}

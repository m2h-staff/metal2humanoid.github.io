# Metal2Humanoid

Metal2Humanoid is a hands-on robotics course developed by its instructors and members of the Homebrew Robotics Network. In the January 2027 MIT IAP offering, students design actuators, assemble a shared humanoid, and test robot policies in simulation.

[Course website](https://metal2humanoid.github.io/) · [January course plan (PDF)](assets/docs/Metal2Humanoid_IAP_2027_Course_Plan.pdf) · [Student notebooks and robot models](https://github.com/hbrnetwork/metal2humanoid)

## Local development

Edit course content in `data/` and page templates in `src/`. From the repository root, use Node.js 18 or newer to build and check the static pages. The preview server requires Python 3.

```sh
npm run build
npm run check
npm run serve
```

Open `http://localhost:8000` to preview the site. Commit the regenerated pages alongside their source changes.

## Media credits

- Willie McClinton recorded the MuJoCo simulations. The course team rendered the Berkeley Humanoid Lite hardware by UC Berkeley’s Hybrid Robotics group (hardware CC BY-SA 4.0, software MIT). Other clips feature Asimov Inc’s Asimov v0 (CERN-OHL-S 2.0) and RoboParty’s Roboto Origin (GPL-3.0). [Individual media credits](data/progress.json)
- The portraits of Ben Zandonati and Tomás Lozano-Pérez come from MIT LIS, Seth Robles’s from MIT School of Engineering, and Willie McClinton’s from USF College of Engineering. Rob Britton’s portrait was contributed to the project.
- The Homebrew Robotics Network owns its logo. Inter is distributed under the [SIL Open Font License](assets/fonts/Inter-OFL.txt).

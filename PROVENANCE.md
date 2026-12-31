# Public content and image provenance

Original project images are unchanged copies of tracked public assets from [Munir at commit 5a419f11](https://github.com/munir-a-khan/Munir/tree/5a419f11c5bb6a888ef135324b2d34044cefbcf2/assets/projects). The original public source ledger is [here](https://github.com/munir-a-khan/Munir/blob/5a419f11c5bb6a888ef135324b2d34044cefbcf2/assets/projects/SOURCES.md).

| Local image | Public asset | Context |
| --- | --- | --- |
| amiga.png | [Public poster](https://github.com/munir-a-khan/Munir/blob/5a419f11c5bb6a888ef135324b2d34044cefbcf2/assets/projects/amiga.png) | Original UC Merced capstone team poster; includes robot field photograph. Academic prototype, team work. |
| rivenforge-manual-analyze.png | [Public screenshot](https://github.com/munir-a-khan/Munir/blob/5a419f11c5bb6a888ef135324b2d34044cefbcf2/assets/projects/rivenforge-manual-analyze.png) | Actual initial manual-analysis UI, before an image is analyzed. |
| skyflip-auction.jpg | [Public fixture](https://github.com/munir-a-khan/Munir/blob/5a419f11c5bb6a888ef135324b2d34044cefbcf2/assets/projects/skyflip-auction.jpg) | Anonymous synthetic fixture, manual planning, no live account or fills. |
| skyflip-craft-forge.jpg | [Public fixture](https://github.com/munir-a-khan/Munir/blob/5a419f11c5bb6a888ef135324b2d34044cefbcf2/assets/projects/skyflip-craft-forge.jpg) | Anonymous synthetic fixture, conditional routes and manual verification. |

SkyFlip source is private and is not linked as public evidence. Development is AI-assisted. No trading performance or profitability is established by these images.

The public [profile README](https://github.com/munir-a-khan/Munir), [AMIGA repository](https://github.com/munir-a-khan/farm-ng-amiga-autonomous-navigation), [rivenforge repository](https://github.com/munir-a-khan/rivenforge), [IndySCC repository](https://github.com/munir-a-khan/IndySCC24), and [MLCommons contribution repository](https://github.com/munir-a-khan/cm4mlperf-inference) provide project context. Award attribution belongs to the capstone team. NREL container experiments through 208 cores describe research scope, not causal speedup, completed GPU work, publication, or production reliability.

The `amiga-600.webp`, `amiga-1200.webp`, and `amiga-1800.webp` previews are deterministic Pillow Lanczos resizes of the unchanged public poster, saved at WebP quality 88. They preserve the full composition. The page uses responsive previews; clicking opens the original PNG.

## SULI research poster

The user supplied and authorized public portfolio use of `SULI_poster_draft.pdf`. The public `assets/nrel-suli-poster.pdf` preserves its one-page content and graphics; institutional PDF metadata identifiers are omitted. The uploaded original is preserved privately unchanged. Preview WebP files are deterministic resized renders of that page. Poster credit: Munir Khan with Arsalane Walid and Selensky, Matt, as printed. The draft compares native and containerized scientific workloads on Kestrel; observations depend on tested configurations and do not establish a causal speedup, statistical significance, peer review, or completed GPU benchmarking. The general-audience abstract is private context and is not published.


## Expanded NREL research case study (November 2026)

At the user's request, the NREL section includes ten original graph images from their `SULI_REPORT.pdf`, dated December 19, 2025. The complete report is not republished. The figure files preserve the original embedded image content. Their 600 px and up-to-1200 px WebP previews are deterministic Pillow Lanczos resizes at quality 90; no data, axes, legends, or plotted points are recreated.

| Asset stem (`assets/nrel-…`) | Source figure | Report page | Context |
| --- | --- | --- | --- |
| cpu-single-node | 3 | 17 (caption 18) | Kestrel CPU MPI single-node scaling baseline, 1–104 cores; not a native/container comparison. |
| cpu-multi-node | 4 | 19 (caption 20) | Kestrel CPU MPI multi-node scaling baseline, 1–208 cores. |
| latency-single-node | 5 | 21 | OSU latency; 2 cores above, 104 below according to the source caption. |
| bandwidth-single-node | 6 | 22 | OSU bandwidth; 2 cores above, 104 below according to the source caption. |
| allreduce-single-node | 7 | 23 | OSU Allreduce. The curves cross; no uniform winner is claimed. |
| allgather-single-node | 8 | 24 | OSU Allgather; 2 cores above, 104 below according to the source caption. |
| latency-multi-node | 9 | 25 | OSU latency; Apptainer, bare metal, selected comparison panels. |
| bandwidth-multi-node | 10 | 26 | OSU bandwidth; Apptainer, bare metal, selected comparison panels. |
| allgather-multi-node | 12 | 28 | OSU Allgather; Apptainer, bare metal, selected comparison panels. |
| pelec-strong-scaling | 13 | 33 | PeleC runtime, 26–208 cores. The two panels repeat curves and highlight different endpoints. |

### Test scope and interpretation

- Selection focuses on Kestrel CPU scaling baselines, clearly identified OSU measurements, and PeleC runtime. Figures are attributed individually by original number and page.
- Native multi-node OSU runs use `srun`; container runs use `mpirun`. Container, MPI library, and launcher effects are therefore not isolated. No universal or causal container speedup, confidence intervals, statistical significance, or production result is asserted.
- GPU benchmarking remains future work. The displayed graph evidence is CPU-based.
- Original plots are shown with descriptive captions, without recreating data or adding measurements, error bars, or speedup percentages.

The original poster and collaborator credits above remain unchanged.

## Current projects (December 2026)

The Rental Yield Scanner cover comes from the project's [original GPU artwork](https://github.com/munir-a-khan/rental-yield-scanner/blob/beedd1f283a56f50ef81850e810617af2ca75011/docs/media/rys-cover.png). The [project documentation](https://github.com/munir-a-khan/rental-yield-scanner/tree/beedd1f283a56f50ef81850e810617af2ca75011) describes coin coverage, local interfaces, and the synthetic offers used in the dashboard walkthrough.

The Nightreign in Bloodborne progress summary draws on the NR Chalices v0.3.0-alpha.7 build notes and the project's copied-save combat trials.

The Work section displays the [scanner dashboard screenshot](https://github.com/munir-a-khan/rental-yield-scanner/blob/beedd1f283a56f50ef81850e810617af2ca75011/docs/media/dashboard.png) with synthetic offers. The NR Chalices gameplay still comes from the project's gallery (`docs/gallery/fulghor-day3-sky-rider.webp` at revision `256a23e`). It shows Fulghor's Day 3 arena in Bloodborne. Both previews open the original image at full resolution.

## December portfolio refresh

- The new SkyFlip Wallet, Flipper, Bazaar, Auctions and phone images are Chromium captures of the Rust service’s embedded interface with offline synthetic data. The older Craft & Forge screen comes from the fixture credited above. The examples do not show a real account or measured profit. No account connection or private repository is needed to browse them.
- The [Rental Yield Scanner walkthrough](https://github.com/munir-a-khan/rental-yield-scanner/blob/beedd1f283a56f50ef81850e810617af2ca75011/docs/media/walkthrough.gif) is delivered as an 8.6-second silent H.264 MP4. It retains the three synthetic screens and timing, with one row of padding for encoding. The page includes a text description.
- The [DocShots paste queue](https://github.com/munir-a-khan/docshots/blob/97e963b57576dc6dc5fd7bab30ac4313ed9d8c85/docs/screenshots/paste-queue.png) and [job report](https://github.com/munir-a-khan/docshots/blob/97e963b57576dc6dc5fd7bab30ac4313ed9d8c85/docs/screenshots/job-report.png) are original project screenshots.
- [Reliable Job Runner](https://github.com/munir-a-khan/reliable-job-runner/blob/750c3be7aa9b52e3060225fc0e3f1031721efc55/docs/dashboard.png) shows synthetic jobs. [AION 2 Progress](https://github.com/munir-a-khan/aion-progress/blob/64439bfebdd5833c6d7c3b2b33a18b3e068a81b1/docs/banner.svg) uses the original illustrated project banner.
- The [Relics gem tier diagram](https://github.com/munir-a-khan/nr-chalices-relics/blob/f2af75152d9c71f218cdfb47ec89c28a278f7fd2/docs/gem-tiers.svg) accompanies the standalone preview. The existing gameplay still shows the separate NR Chalices port.
- The animated wireframe is an original mathematical surface. Peak colors and labels show how many of 28 projects use a technology. The scale doubles at each color stop. The heights and motion are illustrative. A project may appear under several peaks.
- [Project data](work.js) describes the work documented here and in the linked project repositories, including [Job Search Command Center](https://github.com/munir-a-khan/job-search-command-center). The NR Chalices entry covers the standalone Relics builder. The Rust entry for rivenforge includes its Tauri shell. The concepts are editorial groupings.
- Each project contributes one entry per distinct language, tool or concept listed for it. The chart divides each count by all entries in the selected category and projects. For example, 15 projects use Python, which accounts for 15 of 44 language entries across all 28 projects. The chart groups entries beyond the top four when there are more than five categories. Whole percentages use largest-remainder rounding to total 100%. These figures describe the selected work and do not estimate proficiency, time spent or lines of code.

## AI tools and support work

The [AI map](ai-tools.js) links tools to project notes by project ID. The terrain counts projects for each tool. The radar and bars count distinct projects for each task across all tools. A project can appear in several tasks. If two tools helped with the same task on the same project, it counts once. The counts describe the examples included here. They do not measure skill, hours or frequency. The separate tool inventory includes familiarity beyond those examples.

The Claude examples include an [API integration](https://github.com/munir-a-khan/job-search-command-center#why-this-project-leans-on-claude), [pair programming](https://github.com/munir-a-khan/docshots#what-i-wrote-and-what-ai-wrote), [code review](https://github.com/munir-a-khan/reliable-job-runner/blob/main/docs/VALIDATION.md) and a [parser fix](https://github.com/munir-a-khan/rivenforge/commit/28acb672de11420447076b283d34a38c73e0560c). The Codex examples include [AION 2 Progress](https://github.com/munir-a-khan/aion-progress#example-update) and the [Rental Yield Scanner skill](https://github.com/munir-a-khan/rental-yield-scanner/tree/main/.agents/skills/rental-yield-scanner). The film notes describe production work on the demos. The MCP and prompting examples describe my own workflow.

The support examples draw on my [Warframe service](warframe.html#access), the [rivenforge troubleshooting guide](https://github.com/munir-a-khan/rivenforge/blob/main/docs/troubleshooting.md) and [DocShots error handling](https://github.com/munir-a-khan/docshots#when-things-go-wrong). The [logo credits](assets/marks/README.md) cover the local product marks. I use illustrative symbols for Sound, Graphify, Hallmark, MPI and Slurm.

## Project directory and Warframe Market Bot

The [directory](projects.html) covers the account’s 32 repositories at the time of this update. It groups the private NR Chalices work and public Relics edition as one project and includes my NREL research. The profile, a scaffold and two unmodified reference forks are listed separately. The chart includes team projects where I contributed, including [IndySCC](https://github.com/KillgoreAlpha/IndySCC24/pull/2) and [MLPerf Inference](https://github.com/mlcommons/cm4mlperf-inference/pull/69).

The [Warframe Market Bot story](warframe.html) draws on Git history from April 2025 through July 2026, September project conversations and validation reports, the user guide and October builds. Early Wireshark research and ticket support are personal recollections. The hosting account and private source stay private.

- The [administrator](assets/wf-admin.png?v=ledger3) and [personal settings](assets/wf-filters.png?v=ledger3) screenshots use the original dashboard layouts, rendered offline with example values and higher contrast for the demo. They show no production data.
- The four interactive alerts reproduce selected fields from October 25–26, 2026 Discord screenshots in HTML. They omit player names, direct contact commands and unrelated content. The examples are static.
- The two test runs cover different windows. The expanded test decoded 713 of 713 Riven links. That result does not establish a long-term decode rate or uptime.

## Portfolio films

The play icon uses original contour lines based on the terrain motif. The waveform below the introduction link summarizes its published soundtrack in 42 equal intervals. The project replays use the same play icon without a waveform.

The [48-second Warframe demo](assets/warframe.mp4?v=ledger3) shows my original dashboard templates running offline with an example account. The replay uses captured form states, an animated pointer, and higher contrast for readability. Settings were saved in memory. The second half shows excerpts from four actual Discord screenshots with player names masked and direct contact commands cropped out. The Grakata meets the sample conditions, but the original message came from the “all” filter. The Boar came from the separate Vintage alert. The replay sent no messages.

Sound generated the original instrumental score, clicks, keystrokes and notification chime for the edit. The chime marks each archived screenshot. The [English captions](assets/warframe.vtt?v=ledger3) describe the sound cues and the matching filter conditions.

The [2-minute 12-second introduction](assets/intro.mp4?v=43d295c1) combines the animated technology terrain, a sample missing-alert ticket using the Warframe admin demo, the portfolio’s AI tools chart, the Job Runner dashboard, an earlier edit of the SkyFlip trade described below, the AMIGA team’s field photograph and Kestrel benchmark results from my NREL report. The opening and closing use my own recording. A local AI speech model generated the rest of the narration from my voice sample. The film includes [English captions](assets/intro.vtt?v=43d295c1), ten chapter controls and a transcript.

The [32-second SkyFlip replay](assets/skyflip.mp4?v=sky4) uses the dashboard running offline to show one anonymized Precursor Gear trade. A buy order for 11 units filled in two batches. The sale was recorded 17 hours, 53 minutes and 13 seconds after the order. The recorded entry, final sale, fees and net result appear in the film. The exact sell-offer listing time is unknown. The replay shows the offer at the final sale price.

I used SkyFlip’s Midnight theme and framed each shot around the relevant order, receipt or wallet reading. Sound generated the original score and effects for the video. Metallic ticks mark the two fills and a chime marks the sale. The [English captions](assets/skyflip.vtt?v=sky4) describe those cues.

The recording shifts the dates, compresses the wait and uses an illustrative opening balance and interim prices to isolate this trade. The chart omits unrelated activity. One trade cannot establish a typical return. The screenshot gallery remains entirely synthetic.

## Cluster and support examples

The [SC24 team roster](https://sc24.supercomputing.org/2024/09/introducing-the-innovative-indyscc-teams/) identifies Munir Khan on UC Merced’s Team PADSYS. The [SC24 conference mark](https://sc24.supercomputing.org/wp-content/uploads/2023/07/sc24_logo_footer.svg) acknowledges participation in [IndySCC 2024](https://sc24.supercomputing.org/students/indyscc/). It is shown unchanged in accordance with the [conference logo guidelines](https://sc24.supercomputing.org/media/photos-logos/).

The [MLCommons wordmark](https://mlcommons.org/wp-content/themes/mlcommons/build/img/ML-Commons-Logo-white.svg) links to the [Inference working group](https://mlcommons.org/working-groups/benchmarks/inference/). MLPerf and MLCommons are trademarks of the MLCommons Association. The measurements below are a student submission. Neither logo implies endorsement or certification.

The Linpack chart uses the fastest passing solve from each cluster size in the [IndySCC submission](https://github.com/KillgoreAlpha/IndySCC24/pull/2), rounded to three decimal places in TFLOP/s. Each selection links to its original output. The grid represents MPI ranks, not physical placement. Matrix order, block size and process grid come from the execution logs. In the two-node folder, the supplied input differs from the settings recorded at runtime. The [two-node comparison](https://github.com/KillgoreAlpha/IndySCC24/blob/78a50a91d9d52bc8159ac36b980eb11dab565605/HPL%20Hero%20Run%20best%20outputs/2%20node/HPL2node_moretests.out#L19-L93) uses the same problem size and grid throughout. Its 62.72-second spread is the difference between the extremes across five configurations.

The [student BERT submission](https://github.com/mlcommons/cm4mlperf-inference/pull/69) has separate [performance](https://github.com/mlcommons/cm4mlperf-inference/blob/fc6710aba103a42d223b6e3be307a4e90273a356/open/scc135/results/scc135_gpu0.novalocal-reference-gpu-pytorch-cu118/bert-99/offline/performance/run_1/mlperf_log_summary.txt#L1-L47) and [accuracy](https://github.com/mlcommons/cm4mlperf-inference/blob/fc6710aba103a42d223b6e3be307a4e90273a356/open/scc135/results/scc135_gpu0.novalocal-reference-gpu-pytorch-cu118/bert-99/offline/accuracy/accuracy.txt#L1) results. The throughput figure rounds 48.0956 samples per second to 48.10.

The [Hyper-V walkthrough](index.html#troubleshooting) is based on a Windows VM I repaired after a reset. The [diagnostic examples](diagnostics.md) are read-only adaptations. The 3D illustration runs in the browser with [Three.js](assets/three/README.md). It illustrates four places I checked and does not read the viewer’s device settings. The sample support ticket illustrates the steps I would follow, without exposing a player’s data.

[Technology icons](assets/stack/README.md) and [desktop and office icons](assets/workplace/README.md) are served locally.


# 1. Mission/overview

Vizarr is a lightweight, flexible, and extensible viewer tightly aligned with the [OME Zarr Specification](https://ngff.openmicroscopy.org/index.html). The viewer itself does one thing, well: displays cloud-native bioimages. The plugin ecosystem extends this in a flexibly, and the React component library allows other systems to easily integrate with Vizarr.

# 2. Summary of 2026

2026 represented the first full year of Vizarr development by the BioNGFF team. The focus was on: catching up with recent developments in the OME Zarr specification; completing key stabilisation, maintenance, and workflow tasks to aid ongoing development; development of a handful of new features; and improving community engagement and responsiveness to issues. Here is a breakdown of how we did.

## Zarr NGFF Specification Alignment

| Objective    | Status | Notes |
| -------- | ------- | ------ |
| RFC-5 Transformations and Coordinate Systems  |  In progress   | Aligned with 0.6dev3 |
| RFC-9 Single file zip |  Completed   | |
| Multi-resolution plate view  |  Completed   | Adding support for multi-resolution in plates |
| Bioformats2Raw compatibility |  Completed   |  |
| Groundwork for RFC-8 Collections and Extensions |  In progress   | Primarily refactoring to parsing/transformation layer |

## Features

| Objective    | Status | Notes |
| -------- | ------- | ------ |
| Spatial transcriptomics support via Anndata Zarr  |  Completed   |  |
| Support for non-embedded label images  |  Completed   |  |
| Multiple source support |  Completed   | |
| Regions of interest  |  Completed   | Unplanned work completed by Luca Ance of Roche Institute |
| UI modernisation |  Completed   |  |

## Maintenance

| Objective    | Status | Notes |
| -------- | ------- | ------ |
| Publish react component library  |  Completed   |  |
| Improve error handling and logging |  Completed   | Improved for end user and react component consumers |
| Reliable build, release, and deployment pipelines  |  Completed   |  |
| Add automated testing suite |  Completed   |  |
| Create and deploy end-user, API, and contributing documentation |  In progress  |  |
| Improve responsiveness to community issues |  Ongoing  |  |

## Reflections

Overall, we view 2026 as being a successful year with a lot of progress being made in all priority areas. OME Zarr specification alignment is up-to-date with all but the most recent developments, all key feature developments were met, an E2E automated test suite was developed which tested against almost 100 real images, and CI/CD pipelines have (generally) been reliable. Documentation has seen some developments, notably the implementation of automated building of API documentation, an automated pipeline for describing images which lays the groundwork for documentation on the viewer's capabilities, and various updates to the readme and contributing pages.

Responsiveness to community issues rose, with almost half of issues seeing a maintainer response within 7 days, compared to 17% in 2025. While an improvement, 100% of issues at the very least having an initial response within 7 days is a modest target. 

Although a fairly comprehensive automated test suite was developed, it is very slow to run and depends on external data, which caused some test failures and presents an on-going maintenance cost. 

Documentation mostly took a back-seat in 2026, and we have yet to publish a minimal set of documentation for the end-user and React component library API consumers.

It is clear that the work done (or not done) in 2026 lays the groundwork for clear objectives going into 2027.

# 3. Roadmap 2027

2027 will focus on building on the work we started in 2026, with the aim of completion of a number of key milestones.

### Goals

1. Continued close alignment with most recent OME-NGFF specification version
2. Continue to expand and develop plugin ecosystem
3. Improve development workflow and integration
4. Improve user experience
5. Prepare for RFC-8 Collections and Extensions
6. Improve community engagement and responsiveness

##### Objectives

1. Alignment with most recent OME-NGFF specification
	1. RFC-4 Axis Orientation
	2. RFC-3 More axes for thee
	3. RFC-9 Transformations
	4. RFC-8 Collections and Extensions groundwork complete
	5. Alignment with version 0.9 of spec
	
2. Continue to expand and develop plugin ecosystem
	1. SpatialData table and point cloud support
	
3. Improve development workflow and integration
	1. Playwright tests, remote vs local tests.
	2. Resolve longstanding package dependency issues
	3. API clean-up and documentation
	4. Full refactor to parser/adapter architecture
    
4. Improve user experience
	1. Detailed error handling including parsing errors
	2. UI for adding sources, etc.

### Milestones

For more detail on how we aim to meet the objectives of 2027, you can view the project milestones and associated issues:

1. [Fully up-to-date with OME-NGFF 0.9dev](https://github.com/BioNGFF/vizarr/milestone/8)
2. [Component library production-ready](https://github.com/BioNGFF/vizarr/milestone/9)
3. [Bring test suite to full maturity](https://github.com/BioNGFF/vizarr/milestone/10)
4. [Fully prepared for RFC-8 Collections and extensions](https://github.com/BioNGFF/vizarr/milestone/11)
5. [SpatialData tables support](https://github.com/BioNGFF/vizarr/milestone/13)
6. [MVP for Vizarr identity and communication](https://github.com/BioNGFF/vizarr/milestone/12)

### 3. Contributing

Interested in contributing? See our [contributing guide](https://github.com/BioNGFF/vizarr/blob/main/CONTRIBUTING.md)

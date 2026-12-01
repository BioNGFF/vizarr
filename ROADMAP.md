
### 1. Mission/overview

Vizarr is a lightweight, flexible, and extensible viewer tightly aligned with the [OME Zarr Specification](https://ngff.openmicroscopy.org/index.html).

### 3. Summary of 2026

In 2026, we aimed to:

1. Improve OME Zarr specification alignment in line with recent developments
2. Add support for spatial transcriptomics via Anndata Zarr
3. Complete key stabilisation and maintenance tasks to modernise development and release workflows

##### Zarr NGFF Specification Alignment

| Objective    | Status | Notes |

| -------- | ------- | ------ |

| RFC-5 Transformations and Coordinate Systems  |  In progress   | Aligned with 0.6dev3 |
| RFC-9 Single file zip |  Completed   | |
| Multi-resolution plate view  |  Completed   | Adding support for multi-resolution in plates |
| Bioformats2Raw compatibility |  Completed   |  |
| Groundwork for RFC-8 Collections and Extensions |  In progress   | Primarily refactoring to parsing/transformation layer |
##### Features

| Objective    | Status | Notes |

| -------- | ------- | ------ |

| Spatial transcriptomics support via Anndata Zarr  |  Completed   |  |
| Multiple source support |  Completed   | |
| Regions of interest  |  Completed   | Unplanned work completed by Luca Ance of Roche Institute |
| UI modernisation |  Completed   |  |

##### Maintenance

| Objective    | Status | Notes |

| -------- | ------- | ------ |

| Publish react component library  |  Completed   |  |
| Improve error handling and logging |  Completed   | Improved for end user and react component consumers |
| Reliable build, release, and deployment pipelines  |  Completed   |  |
| Add automated testing suite |  Completed   |  |
| Create and deploy end-user, API, and contributing documentation |  In progress  |  |
| Improve responsiveness to community issues |  Completed?  |  |

### 2. Roadmap 

### Goals

1. Continued close alignment with most recent OME-NGFF specification version
2. Continue to expand and develop plugin ecosystem
3. Improve development workflow and integration
4. Improve user experience
5. Prepared for RFC-8 Collections and Extensions

##### Objectives

1. Alignment with most recent OME-NGFF specification
	1. RFC-4 Axis Orientation
	2. RFC-3 More axes for thee
	3. RFC-9 Transformations
	4. RFC-8 Collections and Extensions groundwork complete
	5. Alignment with version 0.9 of spec
	
2. Continue to expand and develop plugin ecosystem
	1. SpatialData table and point cloud support
	2. Multimodal support
	
3. Improve development workflow and integration
	1. Playwright tests, remote vs local tests.
	2. Resolve longstanding package dependency issues
	3. API clean-up and documentation
	4. Full refactor to parser/adapter architecture
4. Improve user experience
	1. Detailed error handling including parsing errors
	2. UI for adding sources, etc.

### Milestones

1. Fully up-to-date with OME-NGFF 0.9dev2
2. API 'production ready'
3. 100% test coverage for UI with Playwright
4. Fully prepared for RFC-8 Collections and extensions
5. SpatialData tables support

### 3. Contributing

Link to contributing docs?

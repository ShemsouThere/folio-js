/**
 * Generated from https://folio.openlegalstandard.org/openapi.json
 * Do not edit by hand. Run `pnpm generate:types` to refresh.
 */
export type paths = {
    "/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * FOLIO Ontology Explorer
         * @description Redirects to the interactive ontology explorer at /explore/tree
         */
        get: operations["root_redirect__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{iri}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Class by IRI (JSON)
         * @description Retrieves ontology class information by its IRI identifier in JSON format
         */
        get: operations["get_class__iri__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{iri}/html": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Class by IRI (HTML)
         * @description Retrieves ontology class information by its IRI identifier in a human-readable HTML format
         */
        get: operations["get_class_html__iri__html_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{iri}/jsonld": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Class by IRI (JSON-LD)
         * @description Retrieves ontology class information by its IRI identifier in JSON-LD format
         */
        get: operations["get_class_jsonld__iri__jsonld_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{iri}/markdown": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Class by IRI (Markdown)
         * @description Retrieves ontology class information by its IRI identifier in Markdown format
         */
        get: operations["get_class_markdown__iri__markdown_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{iri}/xml": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Class by IRI (OWL XML)
         * @description Retrieves ontology class information by its IRI identifier in OWL XML format
         */
        get: operations["get_class_xml__iri__xml_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/connections": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Find Semantic Connections
         * @description Find subject-property-object triples between FOLIO concepts
         */
        get: operations["find_connections_connections_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/explore/api/entity-graph/{iri}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Ancestor-Rooted Entity Graph
         * @description Returns the selected entity plus its ancestor chain (mode=ancestors, default) or its direct children (mode=children) for the entity-graph visualization on /explore/tree. The path parameter accepts either a full FOLIO IRI or its last URL segment.
         */
        get: operations["get_entity_graph_explore_api_entity_graph__iri__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/info/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * API Health Status
         * @description Provides health status of the API and information about the loaded FOLIO ontology
         */
        get: operations["health_info_health_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/properties/all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get All Object Properties
         * @description Retrieve all OWL object properties from the FOLIO ontology
         */
        get: operations["get_all_properties_properties_all_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/properties/browse": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Browse Root Object Properties
         * @description Browse all root-level OWL object properties in a human-readable HTML format
         */
        get: operations["browse_properties_properties_browse_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/properties/tree": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Interactive Property Tree Explorer
         * @description Explore FOLIO object properties using an interactive tree view
         */
        get: operations["explore_property_tree_properties_tree_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/properties/tree/data": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Property Tree Data
         * @description Get hierarchical data for the property tree view
         */
        get: operations["get_property_tree_data_properties_tree_data_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/properties/tree/node/{iri}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Single Property Node Data
         * @description Get detailed data for a single property node
         */
        get: operations["get_property_node_data_properties_tree_node__iri__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/properties/tree/path/{iri}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Path to Property Node
         * @description Get the complete path from root to a specific property in the tree
         */
        get: operations["get_property_path_properties_tree_path__iri__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/properties/tree/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Property Tree
         * @description Search for properties and return a filtered tree structure
         */
        get: operations["search_property_tree_properties_tree_search_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/definition": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search by Definition Content
         * @description Find ontology classes whose definitions contain the given query string, with relevance scores
         */
        get: operations["search_definition_search_definition_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/label": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search by Label Content
         * @description Find ontology classes whose labels contain the given query string, with relevance scores
         */
        get: operations["search_label_search_label_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/area-of-law": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * AI-Powered Area of Law Search
         * @description Use LLM-based semantic search to find areas of law related to your query
         */
        get: operations["search_llm_area_of_law_search_llm_area_of_law_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/asset-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Asset Types
         * @description Get class information using the FOLIO asset types.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_asset_types_search_llm_asset_types_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/communication-modalities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Communication Modalities
         * @description Get class information using the FOLIO communication modalities.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_communication_modalities_search_llm_communication_modalities_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/currencies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Currencies
         * @description Get class information using the FOLIO currencies.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_currencies_search_llm_currencies_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/data-formats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Data Formats
         * @description Get class information using the FOLIO data formats.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_data_formats_search_llm_data_formats_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/document-artifacts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Document Artifacts
         * @description Get class information using the FOLIO document artifacts.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_document_artifacts_search_llm_document_artifacts_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/engagement-terms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Engagement Terms
         * @description Get class information using the FOLIO engagement terms.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_engagement_terms_search_llm_engagement_terms_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Events
         * @description Get class information using the FOLIO events.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_events_search_llm_events_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/expanded": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Natural-Language Search with LLM Query Expansion
         * @description Expand a natural-language query into legal synonyms and terms of art with an LLM, search FOLIO for each, and merge the results with reciprocal rank fusion
         */
        get: operations["search_llm_expanded_search_llm_expanded_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/governmental-bodies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Governmental Bodies
         * @description Get class information using the FOLIO governmental bodies.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_governmental_bodies_search_llm_governmental_bodies_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/industries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Industries
         * @description Get class information using the FOLIO industries.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_industries_search_llm_industries_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/legal-authorities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Legal Authorities
         * @description Get class information using the FOLIO legal authorities.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_legal_authorities_search_llm_legal_authorities_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/locations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Locations
         * @description Get class information using the FOLIO locations.
         */
        get: operations["search_locations_search_llm_locations_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/matter-narrative-formats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Matter Narrative Formats
         * @description Get class information using the FOLIO matter narrative formats.
         */
        get: operations["search_matter_narrative_formats_search_llm_matter_narrative_formats_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/matter-narratives": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Matter Narratives
         * @description Get class information using the FOLIO matter narratives.
         */
        get: operations["search_matter_narratives_search_llm_matter_narratives_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/objectives": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Objectives
         * @description Get class information using the FOLIO objectives.
         */
        get: operations["search_objectives_search_llm_objectives_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/player-actors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Player Actors
         * @description Get class information using the FOLIO player actors.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         query (str): Query string
         *         max_depth (int): Maximum depth
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of classes
         */
        get: operations["search_player_actors_search_llm_player_actors_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/standards-compatibilities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Standards Compatibilities
         * @description Get class information using the FOLIO standards compatibilities.
         */
        get: operations["search_standards_compatibilities_search_llm_standards_compatibilities_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/statuses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Statuses
         * @description Get class information using the FOLIO statuses.
         */
        get: operations["search_statuses_search_llm_statuses_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/llm/system-identifiers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search System Identifiers
         * @description Get class information using the FOLIO system identifiers.
         */
        get: operations["search_system_identifiers_search_llm_system_identifiers_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/prefix": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search by Label Prefix or Substring
         * @description Find ontology classes whose labels start with or contain the given query string
         */
        get: operations["search_prefix_search_prefix_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/query": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Query Concepts with Structured Filters
         * @description Search classes using composable text and structural filters
         */
        get: operations["query_concepts_search_query_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search/query_properties": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Query Properties with Structured Filters
         * @description Search object properties using composable text and structural filters
         */
        get: operations["query_properties_search_query_properties_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/actor_player": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Actor Player Classes
         * @description Retrieve all Actor Player classes from the FOLIO ontology with optional traversal depth
         */
        get: operations["get_actor_player_taxonomy_actor_player_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/area_of_law": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Area of Law Classes
         * @description Retrieve all Area of Law classes from the FOLIO ontology with optional traversal depth
         */
        get: operations["get_area_of_law_taxonomy_area_of_law_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/asset_type": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Asset Type
         * @description Get all classes of type Asset Type.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_asset_type_taxonomy_asset_type_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/branches": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List All Taxonomy Branches
         * @description List all 24 taxonomy branches with concept counts
         */
        get: operations["list_branches_taxonomy_branches_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/browse": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Browse Top-Level OWL Classes
         * @description Browse all top-level OWL classes in the ontology in a human-readable HTML format
         */
        get: operations["browse_top_level_classes_taxonomy_browse_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/communication_modality": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Communication Modality
         * @description Get all classes of type Communication Modality.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_communication_modality_taxonomy_communication_modality_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/currency": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Currency
         * @description Get all classes of type Currency.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_currency_taxonomy_currency_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/data_format": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Data Format
         * @description Get all classes of type Data Format.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_data_format_taxonomy_data_format_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/document_artifact": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Document Artifact
         * @description Get all classes of type Document Artifact.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_document_artifact_taxonomy_document_artifact_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/engagement_terms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Engagement Terms
         * @description Get all classes of type Engagement Terms.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_engagement_terms_taxonomy_engagement_terms_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/event": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Event
         * @description Get all classes of type Event.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_event_taxonomy_event_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/forums_venues": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Forums Venues
         * @description Get all classes of type Forums Venues.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_forums_venues_taxonomy_forums_venues_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/governmental_body": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Governmental Body
         * @description Get all classes of type Governmental Body.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_governmental_body_taxonomy_governmental_body_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/industry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Industry
         * @description Get all classes of type Industry.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_industry_taxonomy_industry_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/language": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Language
         * @description Get all classes of type Language.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_language_taxonomy_language_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/legal_authorities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Legal Authorities
         * @description Get all classes of type Legal Authorities.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_legal_authorities_taxonomy_legal_authorities_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/legal_entity": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Legal Entity
         * @description Get all classes of type Legal Entity.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_legal_entity_taxonomy_legal_entity_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/location": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Location
         * @description Get all classes of type Location.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_location_taxonomy_location_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/matter_narrative": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Matter Narrative
         * @description Get all classes of type Matter Narrative.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_matter_narrative_taxonomy_matter_narrative_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/matter_narrative_format": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Matter Narrative Format
         * @description Get all classes of type Matter Narrative Format.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_matter_narrative_format_taxonomy_matter_narrative_format_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/objectives": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Objectives
         * @description Get all classes of type Objectives.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_objectives_taxonomy_objectives_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/service": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Service
         * @description Get all classes of type Service.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_service_taxonomy_service_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/standards_compatibility": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Standards Compatibility
         * @description Get all classes of type Standards Compatibility.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_standards_compatibility_taxonomy_standards_compatibility_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Status
         * @description Get all classes of type Status.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_status_taxonomy_status_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/system_identifiers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get System Identifiers
         * @description Get all classes of type System Identifiers.
         *
         *     Args:
         *         request (Request): FastAPI request object
         *         max_depth (int): Maximum depth to traverse the graph
         *
         *     Returns:
         *         OWLClassList: Pydantic model with list of OWLClass objects
         */
        get: operations["get_system_identifiers_taxonomy_system_identifiers_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/tree": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Interactive Taxonomy Tree Explorer
         * @description Explore the FOLIO taxonomy using an interactive tree view
         */
        get: operations["explore_taxonomy_tree_taxonomy_tree_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/tree/data": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Taxonomy Tree Data
         * @description Get hierarchical data for the taxonomy tree view in jsTree format
         */
        get: operations["get_tree_data_taxonomy_tree_data_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/tree/node/{iri}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Single Node Data
         * @description Get detailed data for a single taxonomy node
         */
        get: operations["get_node_data_taxonomy_tree_node__iri__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/tree/path/{iri}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Path to Node
         * @description Get the complete path from root to a specific node in the taxonomy tree
         */
        get: operations["get_path_to_node_taxonomy_tree_path__iri__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/taxonomy/tree/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search Taxonomy Tree
         * @description Search for classes and return a filtered tree structure containing only matches and their ancestors
         */
        get: operations["search_taxonomy_tree_taxonomy_tree_search_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
};
export type webhooks = Record<string, never>;
export type components = {
    schemas: {
        /**
         * ExpandedSearchHit
         * @description One fused search hit from LLM query-expansion search.
         */
        ExpandedSearchHit: {
            /**
             * Matched Via
             * @description The query and/or expansion terms whose searches returned this class, strongest first
             */
            matched_via: string[];
            /** @description The matching FOLIO class */
            owl_class: components["schemas"]["OWLClass"];
            /**
             * Score
             * @description Weighted reciprocal-rank-fusion score (higher is better; comparable only within one response)
             */
            score: number;
        };
        /**
         * ExpandedSearchResults
         * @description Results of an LLM query-expansion search.
         */
        ExpandedSearchResults: {
            /**
             * Expansion Source
             * @description "llm" (fresh call), "cache" (cached expansions) or "none" (LLM unavailable/failed: plain label search)
             * @enum {string}
             */
            expansion_source: "llm" | "cache" | "none";
            /**
             * Expansions
             * @description LLM-generated synonyms and related legal terms that were also searched
             */
            expansions: string[];
            /**
             * Query
             * @description The (normalised) query that was searched
             */
            query: string;
            /**
             * Results
             * @description Fused hits, best first
             */
            results: components["schemas"]["ExpandedSearchHit"][];
        };
        /**
         * FOLIOGraphInfo
         * @description Information about the loaded FOLIO ontology graph.
         *
         *     This model contains metadata about the FOLIO ontology graph that is currently
         *     loaded in the API, including its size, source, and descriptive information.
         *
         *     Attributes:
         *         num_classes: Total number of ontology classes in the graph
         *         title: Title of the FOLIO ontology
         *         description: Description of the FOLIO ontology
         *         source_type: Source type of the ontology (http or github)
         *         http_url: HTTP URL of the ontology source (when source_type is 'http')
         *         github_repo_owner: GitHub repository owner (when source_type is 'github')
         *         github_repo_name: GitHub repository name (when source_type is 'github')
         *         github_repo_branch: GitHub repository branch (when source_type is 'github')
         *
         *     Example:
         *         ```json
         *         {
         *           "num_classes": 1025,
         *           "title": "FOLIO Ontology",
         *           "description": "Federated Open Legal Information Ontology",
         *           "source_type": "github",
         *           "http_url": null,
         *           "github_repo_owner": "alea-institute",
         *           "github_repo_name": "folio",
         *           "github_repo_branch": "2.0.0"
         *         }
         *         ```
         */
        FOLIOGraphInfo: {
            /**
             * Description
             * @description Description of the FOLIO ontology
             * @example Federated Open Legal Information Ontology
             */
            description: string;
            /**
             * Github Repo Branch
             * @description GitHub repository branch (when source_type is 'github')
             * @example 2.0.0
             */
            github_repo_branch?: string | null;
            /**
             * Github Repo Name
             * @description GitHub repository name (when source_type is 'github')
             * @example folio
             */
            github_repo_name?: string | null;
            /**
             * Github Repo Owner
             * @description GitHub repository owner (when source_type is 'github')
             * @example alea-institute
             */
            github_repo_owner?: string | null;
            /**
             * Http Url
             * @description HTTP URL of the ontology source (when source_type is 'http')
             */
            http_url?: string | null;
            /**
             * Num Classes
             * @description Total number of ontology classes in the graph
             * @example 1025
             */
            num_classes: number;
            /**
             * Num Properties
             * @description Total number of OWL object properties in the graph
             * @example 175
             */
            num_properties: number;
            /**
             * Source Type
             * @description Source type of the ontology (http or github)
             * @example github
             * @enum {string}
             */
            source_type: "http" | "github";
            /**
             * Title
             * @description Title of the FOLIO ontology
             * @example FOLIO Ontology
             */
            title: string;
        };
        /**
         * HealthResponse
         * @description Response model for the health check endpoint.
         *
         *     This model contains information about the API's health status and
         *     metadata about the loaded FOLIO ontology graph.
         *
         *     Attributes:
         *         status: Health status of the API ("healthy" when operational)
         *         folio_graph: Information about the loaded FOLIO ontology graph
         *
         *     Example:
         *         ```json
         *         {
         *           "status": "healthy",
         *           "folio_graph": {
         *             "num_classes": 1025,
         *             "title": "FOLIO Ontology",
         *             "description": "Federated Open Legal Information Ontology",
         *             "source_type": "github",
         *             "http_url": null,
         *             "github_repo_owner": "alea-institute",
         *             "github_repo_name": "folio",
         *             "github_repo_branch": "2.0.0"
         *           }
         *         }
         *         ```
         */
        HealthResponse: {
            /** @description Information about the loaded FOLIO ontology graph */
            folio_graph: components["schemas"]["FOLIOGraphInfo"];
            /**
             * Status
             * @description Health status of the API
             * @example healthy
             * @enum {string}
             */
            status: "healthy" | "unhealthy";
        };
        /** HTTPValidationError */
        HTTPValidationError: {
            /** Detail */
            detail?: components["schemas"]["ValidationError"][];
        };
        /**
         * OWLClass
         * @description OWLClass model for the FOLIO package, which represents an OWL class in the FOLIO
         *     ontology/taxonomy style.
         *
         *     TODO: think about future-proofing for next-gen roadmap.
         */
        OWLClass: {
            /**
             * Alternative Labels
             * @description {http://www.w3.org/2004/02/skos/core#}altLabel
             */
            alternative_labels?: string[];
            /**
             * Comment
             * @description {http://www.w3.org/2000/01/rdf-schema#}comment
             */
            comment?: string | null;
            /**
             * Country
             * @description {http://www.loc.gov/mads/rdf/v1#}country
             */
            country?: string | null;
            /**
             * Definition
             * @description {http://www.w3.org/2004/02/skos/core#}definition
             */
            definition?: string | null;
            /**
             * Deprecated
             * @description {http://www.w3.org/2002/07/owl#}deprecated
             * @default false
             */
            deprecated: boolean;
            /**
             * Description
             * @description {http://purl.org/dc/elements/1.1/}description
             */
            description?: string | null;
            /**
             * Editorial Note
             * @description {http://www.w3.org/2004/02/skos/core#}editorialNote
             */
            editorial_note?: string | null;
            /**
             * Examples
             * @description {http://www.w3.org/2004/02/skos/core#}example
             */
            examples?: string[];
            /**
             * Hidden Label
             * @description {http://www.w3.org/2004/02/skos/core#}hiddenLabel
             */
            hidden_label?: string | null;
            /**
             * History Note
             * @description {http://www.w3.org/2004/02/skos/core#}historyNote
             */
            history_note?: string | null;
            /**
             * Identifier
             * @description {http://purl.org/dc/elements/1.1/}identifier
             */
            identifier?: string | null;
            /**
             * In Scheme
             * @description {http://www.w3.org/2004/02/skos/core#}inScheme
             */
            in_scheme?: string | null;
            /**
             * Iri
             * @description {http://www.w3.org/2002/07/owl#}Class
             */
            iri: string;
            /**
             * Is Defined By
             * @description {http://www.w3.org/2000/01/rdf-schema#}isDefinedBy
             */
            is_defined_by?: string | null;
            /**
             * Label
             * @description {http://www.w3.org/2000/01/rdf-schema#}label
             */
            label?: string | null;
            /**
             * Notes
             * @description {http://www.w3.org/2004/02/skos/core#}note
             */
            notes?: string[];
            /**
             * Parent Class Of
             * @description {http://www.w3.org/2000/01/rdf-schema#}subClassOf
             */
            parent_class_of?: string[];
            /**
             * Preferred Label
             * @description {http://www.w3.org/2004/02/skos/core#}prefLabel
             */
            preferred_label?: string | null;
            /**
             * See Also
             * @description {http://www.w3.org/2000/01/rdf-schema#}seeAlso
             */
            see_also?: string[];
            /**
             * Source
             * @description {http://purl.org/dc/elements/1.1/}source
             */
            source?: string | null;
            /**
             * Sub Class Of
             * @description {http://www.w3.org/2000/01/rdf-schema#}subClassOf
             */
            sub_class_of?: string[];
            /**
             * Translations
             * @description translations from other languages
             */
            translations?: {
                [key: string]: string;
            };
        };
        /**
         * OWLClassList
         * @description A collection of OWLClass objects from the FOLIO ontology.
         *
         *     This model represents a list of ontology classes returned by various
         *     endpoints, particularly the taxonomy endpoints that return multiple
         *     classes of a specific type.
         *
         *     Attributes:
         *         classes: A list of OWLClass objects representing FOLIO ontology classes
         *
         *     Example:
         *         ```json
         *         {
         *           "classes": [
         *             {
         *               "iri": "R8pNPutX0TN6DlEqkyZuxSw",
         *               "label": "Lessor",
         *               "definition": "A party that grants a right to use something in return for payment.",
         *               "subClassOf": ["oS5FqyVBbOYQbhqb0G28oZR"],
         *               ...
         *             },
         *             ...
         *           ]
         *         }
         *         ```
         */
        OWLClassList: {
            /**
             * Classes
             * @description List of OWLClass objects from the FOLIO ontology
             * @example [
             *       {
             *         "definition": "A party that grants a right to use something in return for payment.",
             *         "iri": "R8pNPutX0TN6DlEqkyZuxSw",
             *         "label": "Lessor"
             *       }
             *     ]
             */
            classes: components["schemas"]["OWLClass"][];
            /**
             * Properties
             * @description List of OWLObjectProperty objects matching the search
             */
            properties?: components["schemas"]["OWLObjectProperty"][];
        };
        /**
         * OWLObjectProperty
         * @description OWLObjectProperty model for the FOLIO package, which represents an OWL object property
         *     that connects two instances/classes in the ontology.
         */
        OWLObjectProperty: {
            /**
             * Alternative Labels
             * @description {http://www.w3.org/2004/02/skos/core#}altLabel
             */
            alternative_labels?: string[];
            /**
             * Definition
             * @description {http://www.w3.org/2004/02/skos/core#}definition
             */
            definition?: string | null;
            /**
             * Domain
             * @description {http://www.w3.org/2000/01/rdf-schema#}domain
             */
            domain?: string[];
            /**
             * Examples
             * @description {http://www.w3.org/2004/02/skos/core#}example
             */
            examples?: string[];
            /**
             * Inverse Of
             * @description {http://www.w3.org/2002/07/owl#}inverseOf
             */
            inverse_of?: string | null;
            /**
             * Iri
             * @description {http://www.w3.org/2002/07/owl#}ObjectProperty
             */
            iri: string;
            /**
             * Label
             * @description {http://www.w3.org/2000/01/rdf-schema#}label
             */
            label?: string | null;
            /**
             * Preferred Label
             * @description {http://www.w3.org/2004/02/skos/core#}prefLabel
             */
            preferred_label?: string | null;
            /**
             * Range
             * @description {http://www.w3.org/2000/01/rdf-schema#}range
             */
            range?: string[];
            /**
             * Sub Property Of
             * @description {http://www.w3.org/2000/01/rdf-schema#}subPropertyOf
             */
            sub_property_of?: string[];
        };
        /**
         * OWLObjectPropertyList
         * @description A collection of OWLObjectProperty objects from the FOLIO ontology.
         *
         *     Attributes:
         *         properties: A list of OWLObjectProperty objects representing FOLIO ontology object properties
         */
        OWLObjectPropertyList: {
            /**
             * Properties
             * @description List of OWLObjectProperty objects from the FOLIO ontology
             * @example [
             *       {
             *         "definition": "A relationship indicating that something was drafted.",
             *         "iri": "R6qohvM786wjw0MNQJg9Dq",
             *         "label": "drafted"
             *       }
             *     ]
             */
            properties: components["schemas"]["OWLObjectProperty"][];
        };
        /**
         * OWLSearchResults
         * @description Search results containing FOLIO ontology classes with relevance scores.
         *
         *     This model represents the results of search operations that return ontology
         *     classes along with relevance scores indicating how well each class matches
         *     the search query.
         *
         *     Attributes:
         *         results: A list of tuples where each tuple contains an OWLClass and its
         *                 relevance score (higher scores indicate better matches)
         *
         *     Example:
         *         ```json
         *         {
         *           "results": [
         *             [
         *               {
         *                 "iri": "R8pNPutX0TN6DlEqkyZuxSw",
         *                 "label": "Lessor",
         *                 "definition": "A party that grants a right to use something in return for payment.",
         *                 ...
         *               },
         *               0.95
         *             ],
         *             ...
         *           ]
         *         }
         *         ```
         */
        OWLSearchResults: {
            /**
             * Results
             * @description List of tuples containing OWLClass objects and their relevance scores
             * @example [
             *       [
             *         {
             *           "definition": "A party that grants a right to use something in return for payment.",
             *           "iri": "R8pNPutX0TN6DlEqkyZuxSw",
             *           "label": "Lessor"
             *         },
             *         0.95
             *       ]
             *     ]
             */
            results: [
                components["schemas"]["OWLClass"],
                number
            ][];
        };
        /** ValidationError */
        ValidationError: {
            /** Context */
            ctx?: Record<string, never>;
            /** Input */
            input?: unknown;
            /** Location */
            loc: (string | number)[];
            /** Message */
            msg: string;
            /** Error Type */
            type: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
    root_redirect__get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Redirect to the FOLIO Ontology Explorer */
            302: {
                headers: {
                    /** @description URL to the explorer page */
                    Location?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_class__iri__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successfully retrieved class information */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "iri": "R8pNPutX0TN6DlEqkyZuxSw",
                     *       "label": "Lessor",
                     *       "definition": "A party that grants a right to use something in return for payment.",
                     *       "subClassOf": [
                     *         "oS5FqyVBbOYQbhqb0G28oZR"
                     *       ],
                     *       "superClassOfIris": [
                     *         "tBwJ5Vv1FxWdYC7hb3rCJcG"
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["OWLClass"];
                };
            };
            /** @description Class not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "message": "Class not found."
                     *     }
                     */
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_class_html__iri__html_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_class_jsonld__iri__jsonld_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_class_markdown__iri__markdown_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successfully retrieved class information in Markdown format */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                    /**
                     * @example # Lessor
                     *
                     *     A party that grants a right to use something in return for payment.
                     *
                     *     ## Taxonomy
                     *
                     *     * Parent class: Party
                     *     * Child classes: None
                     *
                     *     ## Properties
                     *
                     *     * grants_rights
                     */
                    "text/markdown": unknown;
                };
            };
            /** @description Class not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /** @example Class not found. */
                    "text/plain": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_class_xml__iri__xml_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    find_connections_connections_get: {
        parameters: {
            query: {
                object?: string | null;
                property?: string | null;
                subject: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_entity_graph_explore_api_entity_graph__iri__get: {
        parameters: {
            query?: {
                mode?: string;
            };
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    health_info_health_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description API is healthy and operational */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "healthy",
                     *       "folio_graph": {
                     *         "num_classes": 1025,
                     *         "title": "FOLIO Ontology",
                     *         "description": "Federated Open Legal Information Ontology",
                     *         "source_type": "github",
                     *         "github_repo_owner": "alea-institute",
                     *         "github_repo_name": "folio",
                     *         "github_repo_branch": "2.0.0"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["HealthResponse"];
                };
            };
            /** @description API service is currently unavailable */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "unhealthy"
                     *     }
                     */
                    "application/json": unknown;
                };
            };
        };
    };
    get_all_properties_properties_all_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    browse_properties_properties_browse_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    explore_property_tree_properties_tree_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_property_tree_data_properties_tree_data_get: {
        parameters: {
            query?: {
                node_id?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_property_node_data_properties_tree_node__iri__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_property_path_properties_tree_path__iri__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_property_tree_properties_tree_search_get: {
        parameters: {
            query: {
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_definition_search_definition_get: {
        parameters: {
            query: {
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_label_search_label_get: {
        parameters: {
            query: {
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_llm_area_of_law_search_llm_area_of_law_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_asset_types_search_llm_asset_types_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_communication_modalities_search_llm_communication_modalities_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_currencies_search_llm_currencies_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_data_formats_search_llm_data_formats_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_document_artifacts_search_llm_document_artifacts_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_engagement_terms_search_llm_engagement_terms_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_events_search_llm_events_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_llm_expanded_search_llm_expanded_get: {
        parameters: {
            query: {
                /** @description Also search class definitions (at half weight) */
                include_definitions?: boolean;
                /** @description Maximum number of results */
                limit?: number;
                /** @description Maximum LLM expansions to search (0 = plain label search) */
                max_expansions?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Fused results and the expansions used */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "query": "my landlord won't fix the heat",
                     *       "expansions": [
                     *         "Implied Warranty of Habitability",
                     *         "Landlord-Tenant Law",
                     *         "Constructive Eviction"
                     *       ],
                     *       "expansion_source": "llm",
                     *       "results": [
                     *         {
                     *           "owl_class": {
                     *             "iri": "https://folio.openlegalstandard.org/RBRosNDPt8cNUuRnoPqYufN",
                     *             "label": "Breach of Implied Warranty of Habitability"
                     *           },
                     *           "score": 0.0328,
                     *           "matched_via": [
                     *             "Implied Warranty of Habitability"
                     *           ]
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["ExpandedSearchResults"];
                };
            };
            /** @description Query too short or too long */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_governmental_bodies_search_llm_governmental_bodies_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_industries_search_llm_industries_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_legal_authorities_search_llm_legal_authorities_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_locations_search_llm_locations_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_matter_narrative_formats_search_llm_matter_narrative_formats_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_matter_narratives_search_llm_matter_narratives_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_objectives_search_llm_objectives_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_player_actors_search_llm_player_actors_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_standards_compatibilities_search_llm_standards_compatibilities_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_statuses_search_llm_statuses_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_system_identifiers_search_llm_system_identifiers_get: {
        parameters: {
            query: {
                max_depth?: number;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLSearchResults"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_prefix_search_prefix_get: {
        parameters: {
            query: {
                /** @description Optional cap on the number of classes and, separately, of properties returned (ranked order is kept). Omit for every match. */
                limit?: number | null;
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successfully retrieved matching classes */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "classes": [
                     *         {
                     *           "iri": "8H5wUAUQ0N9s4hHaF2cNO8k",
                     *           "label": "Contract",
                     *           "definition": "A legally binding agreement between two or more parties."
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Invalid query parameter */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "detail": "Query must be between 2 and 1024 characters"
                     *     }
                     */
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    query_concepts_search_query_get: {
        parameters: {
            query?: {
                alt_label?: string | null;
                any_text?: string | null;
                branch?: string | null;
                country?: string | null;
                definition?: string | null;
                deprecated?: boolean;
                example?: string | null;
                has_children?: boolean | null;
                label?: string | null;
                limit?: number;
                match_mode?: string;
                parent_iri?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    query_properties_search_query_properties_get: {
        parameters: {
            query?: {
                definition?: string | null;
                domain_iri?: string | null;
                has_inverse?: boolean | null;
                label?: string | null;
                limit?: number;
                match_mode?: string;
                range_iri?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLObjectPropertyList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_actor_player_taxonomy_actor_player_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successfully retrieved actor player classes */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "classes": [
                     *         {
                     *           "iri": "kL8jH4gF2dS5aP9oI6uY3tR",
                     *           "label": "Legal Person",
                     *           "definition": "An entity recognized by the legal system as having legal rights and obligations."
                     *         },
                     *         {
                     *           "iri": "7bN3mK6jH5gF1dS4aP8oI7u",
                     *           "label": "Natural Person",
                     *           "definition": "A human being, as distinguished from a legal entity created by law."
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation error (e.g., invalid max_depth parameter) */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "detail": [
                     *         {
                     *           "loc": [
                     *             "query",
                     *             "max_depth"
                     *           ],
                     *           "msg": "value is not a valid integer",
                     *           "type": "type_error.integer"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": unknown;
                };
            };
        };
    };
    get_area_of_law_taxonomy_area_of_law_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_asset_type_taxonomy_asset_type_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_branches_taxonomy_branches_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    browse_top_level_classes_taxonomy_browse_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_communication_modality_taxonomy_communication_modality_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_currency_taxonomy_currency_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_data_format_taxonomy_data_format_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_document_artifact_taxonomy_document_artifact_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_engagement_terms_taxonomy_engagement_terms_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_event_taxonomy_event_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_forums_venues_taxonomy_forums_venues_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_governmental_body_taxonomy_governmental_body_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_industry_taxonomy_industry_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_language_taxonomy_language_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_legal_authorities_taxonomy_legal_authorities_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_legal_entity_taxonomy_legal_entity_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_location_taxonomy_location_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_matter_narrative_taxonomy_matter_narrative_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_matter_narrative_format_taxonomy_matter_narrative_format_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_objectives_taxonomy_objectives_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_service_taxonomy_service_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_standards_compatibility_taxonomy_standards_compatibility_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_status_taxonomy_status_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_system_identifiers_taxonomy_system_identifiers_get: {
        parameters: {
            query?: {
                max_depth?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OWLClassList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    explore_taxonomy_tree_taxonomy_tree_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_tree_data_taxonomy_tree_data_get: {
        parameters: {
            query?: {
                max_depth?: number;
                node_id?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_node_data_taxonomy_tree_node__iri__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_path_to_node_taxonomy_tree_path__iri__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                iri: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_taxonomy_tree_taxonomy_tree_search_get: {
        parameters: {
            query: {
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
}

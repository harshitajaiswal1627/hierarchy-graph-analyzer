/**
 * Core Graph Processing Engine
 */

const validateEdge = (edge) => {
    const trimmed = typeof edge === 'string' ? edge.trim() : ""; // Trim whitespace first [cite: 39]
    if (!trimmed) return { valid: false, entry: edge };

    // Format: X->Y (single uppercase A-Z) [cite: 37]
    const pattern = /^[A-Z]->[A-Z]$/;
    if (!pattern.test(trimmed)) return { valid: false, entry: trimmed };

    const [parent, child] = trimmed.split("->");
    if (parent === child) return { valid: false, entry: trimmed }; // Self-loop is invalid [cite: 39]

    return { valid: true, parent, child, formatted: trimmed };
};

const processGraph = (rawData) => {
    const invalid_entries = [];
    const duplicate_edges = [];
    const seenEdges = new Set();
    const validEdges = [];
    const childToParent = new Map();
    const allNodes = new Set();

    rawData.forEach(entry => {
        const { valid, parent, child, formatted } = validateEdge(entry);
        if (!valid) {
            invalid_entries.push(String(entry)); // Push to invalid entries [cite: 38]
            return;
        }

        allNodes.add(parent);
        allNodes.add(child);

        if (seenEdges.has(formatted)) {
            // Push repeated edges once [cite: 42, 43]
            if (!duplicate_edges.includes(formatted)) duplicate_edges.push(formatted);
            return;
        }

        // Multi-parent rule: first-encountered parent wins [cite: 51]
        if (childToParent.has(child)) {
            seenEdges.add(formatted); // Silently discarded [cite: 52]
            return;
        }

        seenEdges.add(formatted);
        childToParent.set(child, parent);
        validEdges.push({ parent, child });
    });

    const adj = {};
    allNodes.forEach(node => adj[node] = []);
    validEdges.forEach(({ parent, child }) => adj[parent].push(child));

    // Find disconnected components
    const visited = new Set();
    const components = [];
    const undirectedAdj = {};
    allNodes.forEach(n => undirectedAdj[n] = []);
    validEdges.forEach(({ parent, child }) => {
        undirectedAdj[parent].push(child);
        undirectedAdj[child].push(parent);
    });

    allNodes.forEach(node => {
        if (!visited.has(node)) {
            const component = [];
            const queue = [node];
            visited.add(node);
            while (queue.length) {
                const curr = queue.shift();
                component.push(curr);
                undirectedAdj[curr].forEach(neighbor => {
                    if (!visited.has(neighbor)) {
                        visited.add(neighbor);
                        queue.push(neighbor);
                    }
                });
            }
            components.push(component);
        }
    });

    const hierarchies = [];
    let total_trees = 0;
    let total_cycles = 0;
    let largest_tree_root = "";
    let maxDepth = -1;

    components.forEach(comp => {
        // Root is node never appearing as child [cite: 47]
        const roots = comp.filter(node => !childToParent.has(node));
        
        let root;
        let isPureCycle = roots.length === 0;

        if (!isPureCycle) {
            root = roots.sort()[0]; // Tie-breaker [cite: 62]
        } else {
            root = comp.sort()[0]; // Pure cycle root: lexicographically smallest [cite: 50]
        }

        const hasCycle = detectCycle(root, adj);
        
        if (hasCycle || isPureCycle) {
            total_cycles++;
            hierarchies.push({ root, tree: {}, has_cycle: true }); // Cycle: tree is {} [cite: 54]
        } else {
            total_trees++; // Only valid non-cyclic trees [cite: 63]
            const { tree, depth } = buildNestedTree(root, adj);
            hierarchies.push({ root, tree: { [root]: tree }, depth });

            // Largest Tree Summary Logic [cite: 31, 62]
            if (depth > maxDepth) {
                maxDepth = depth;
                largest_tree_root = root;
            } else if (depth === maxDepth && (!largest_tree_root || root < largest_tree_root)) {
                largest_tree_root = root;
            }
        }
    });

    return { hierarchies, invalid_entries, duplicate_edges, summary: { total_trees, total_cycles, largest_tree_root } };
};

function detectCycle(startNode, adj) {
    const visited = new Set();
    const recStack = new Set();
    const dfs = (node) => {
        visited.add(node);
        recStack.add(node);
        for (const neighbor of (adj[node] || [])) {
            if (!visited.has(neighbor)) {
                if (dfs(neighbor)) return true;
            } else if (recStack.has(neighbor)) return true;
        }
        recStack.delete(node);
        return false;
    };
    return dfs(startNode);
}

function buildNestedTree(node, adj) {
    const children = adj[node] || [];
    const tree = {};
    let currentMaxDepth = 1; // Depth is number of nodes [cite: 58, 61]
    children.forEach(child => {
        const res = buildNestedTree(child, adj);
        tree[child] = res.tree;
        currentMaxDepth = Math.max(currentMaxDepth, 1 + res.depth);
    });
    return { tree, depth: currentMaxDepth };
}

module.exports = { processGraph };
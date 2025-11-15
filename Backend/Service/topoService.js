const Dependency = require("../Model/Dependency");

exports.performTopologicalSort = async (vertices, edges) => {

   const adj = Array.from({ length: vertices }, () => []);
  const indegree = Array(vertices).fill(0);

  edges.forEach(([from, to]) => {
    adj[from].push(to);
    indegree[to]++;
  });

 
};

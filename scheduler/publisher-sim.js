// Simulated publisher. Nothing leaves the browser. Every answer is marked Simulated.
//   PublisherSim.send(post) -> Promise<{ ok: true, simulated: true, receipt, sentAt } | { ok: false, simulated: true, error }>
// Fails for roughly one send in five, and always when the post text contains "fail", so you can design the failure state.
;(function () {
  let count = 0
  window.PublisherSim = {
    send(post) {
      count += 1
      const fail = /fail/i.test(post && post.text || "") || count % 5 === 0
      return new Promise((resolve) => setTimeout(() => {
        if (fail) resolve({ ok: false, simulated: true, error: "Simulated: the publisher rejected this post (try again)." })
        else resolve({ ok: true, simulated: true, receipt: "SIM-" + Math.floor(10000 + Math.random() * 89999), sentAt: new Date().toISOString() })
      }, 900))
    },
  }
})()

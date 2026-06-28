const div = document.createElement("div");
div.classList.add("container");

const body = `
    <div class="div1">
        <h1 class="h11" >Learn to code by watching others</h1>
        <p class="p1" >
          See how experienced developers solve problems in real-time. Watching
          scripted tutorials is great, but understanding how developers think is
          invaluable.
        </p>
      </div>
      <div class="divv">
        <div class="div2"><span>Try it free 7 days</span> then $20/mo. thereafter</div>
        <form action="#">
          <input
            type="text"
            name="text"
            id="text"
            class="inputtext"
            placeholder="First Name"
            required 
            class="inputtext"
          />
          <input
            type="text"
            name="text"
            id="text"
            class="inputtext"
            placeholder="Last Name"
            required
            class="inputtext"
          />
          <input
            type="email"
            name="text"
            id="text"
            class="inputtext"
            placeholder="Email Address"
            required 
            class="inputtext"
          />
          <input
            type="password"
            name="text"
            id="text"
            class="inputtext"
            placeholder="Password"
            required 
            class="inputtext"
          />
          <input type="submit" value="Claim your free trial" class="inputsubmit" />
          <p class="p2" >
            By clicking the button, you are agreeing to our
            <span>Terms and Services</span>
          </p>
        </form>
      </div>
`;

document.body.appendChild(div);

div.innerHTML = body;

/*
 * The incident desk: real kinds of trouble for people who work with networks, security or DevOps. In each one you
 * first find the line that shows the cause, then you choose the fix. Every machine, name and address is made up. The
 * addresses are from the ranges that are kept free for examples and for private networks.
 */

export type Role = 'network' | 'security' | 'devops';
export const ROLES: Record<Role, { name: string; about: string }> = {
  network: { name: 'Network', about: 'Routes, delays, packets and names' },
  security: { name: 'Security', about: 'Logs, firewalls, code and secrets' },
  devops: { name: 'DevOps', about: 'Containers, disks, services and certificates' },
};

export interface Incident {
  role: Role;
  title: string;
  /** What people notice. */
  report: string;
  find: string;
  /** Lines that start with $ or # are only for reading. The rest can be picked. */
  screen: string[];
  /** The line that shows the cause, by its place in the list. */
  cause: number;
  hint: string;
  ask: string;
  /** The first one is right. They are shuffled before they are shown. */
  fixes: [right: string, ...wrong: string[]];
  why: string;
}

export const INCIDENTS: Incident[] = [
  {
    role: 'network', title: 'The dish computer is alone', report: 'It reaches its neighbours in the control room, but nothing outside.',
    find: 'Which line is wrong?',
    screen: ['$ ip addr show eth0', 'inet 10.20.30.77/27 brd 10.20.30.95 scope global eth0', '$ ip route', 'default via 10.20.30.97 dev eth0 onlink', '10.20.30.64/27 dev eth0 proto kernel scope link src 10.20.30.77', '# Site plan: the gateway has the first address of each subnet'],
    cause: 3, hint: 'A /27 has 32 addresses. This one starts at .64, so where does it end?',
    ask: 'What should the gateway be?', fixes: ['10.20.30.65', '10.20.30.64', '10.20.30.95'],
    why: 'The subnet goes from .64 to .95, so .97 is outside it. The first address a machine can have is .65. The two at the ends are the network itself and the broadcast.',
  },
  {
    role: 'network', title: 'The slow way up', report: 'Commands to the satellite take almost 200 ms. Last week it was 12.',
    find: 'At which hop does the delay start?',
    screen: ['$ traceroute sat-gw.nighteye.example', '1  10.0.0.1        0.6 ms', '2  10.0.8.1       92.3 ms', '3  192.0.2.9       4.8 ms', '4  192.0.2.41    186.2 ms', '5  198.51.100.7  187.0 ms', '6  sat-gw        188.4 ms'],
    cause: 4, hint: 'A real delay stays in every hop behind it.',
    ask: 'Hop 2 shows 92 ms too. Why is it not the problem?', fixes: ['It only answers probes slowly. The hops behind it are fast', 'It has a private address, so its time does not count', 'The first three hops are always slow'],
    why: 'Routers answer probes last, after their real work. If the next hops are fast, traffic passes through quickly. From hop 4 on, everything stays slow, so the link before it is the one to look at.',
  },
  {
    role: 'network', title: 'Small messages only', report: 'Short commands arrive. Pictures start to load and then hang, but only through the tunnel.',
    find: 'Which line explains it?',
    screen: ['$ ip link show tun0', 'tun0: <POINTOPOINT,UP,LOWER_UP> mtu 1500 state UNKNOWN', '$ ping -M do -s 1372 sat-gw', '1380 bytes from sat-gw: icmp_seq=1 ttl=60 time=31.2 ms', '$ ping -M do -s 1472 sat-gw', 'From 10.0.8.1 icmp_seq=1 Frag needed and DF set (mtu = 1400)'],
    cause: 5, hint: 'Compare the ping that works with the one that does not. Only the size is different.',
    ask: 'What fixes it?', fixes: ['Set the tunnel to an MTU of 1400', 'Raise the MTU to 9000', 'Send more pings to keep it awake'],
    why: 'Something on the way takes packets of 1400 bytes at most, and the tunnel sends 1500. Large packets are lost, small ones fit. Limiting the TCP segment size to 1360 would help as well.',
  },
  {
    role: 'network', title: 'A name nobody knows', report: 'telemetry.nighteye.example can’t be found. Its address, 203.0.113.20, answers.',
    find: 'Which line is wrong?',
    screen: ['$ dig telemetry.nighteye.example | grep status', ';; opcode: QUERY, status: NXDOMAIN, id: 20817', '$ cat zones/nighteye.example', '@          IN  SOA  ns1 admin 2026122301 7200 900 1209600 300', 'www        IN  A    203.0.113.10', 'telemtry   IN  A    203.0.113.20', 'mail       IN  A    203.0.113.30'],
    cause: 5, hint: 'NXDOMAIN means that this exact name does not exist. Read the names letter by letter.',
    ask: 'What has to happen after the name is corrected?', fixes: ['Raise the serial number and reload the zone', 'Restart every browser', 'Nothing. The other servers notice by themselves'],
    why: 'Second name servers compare the serial number. If it stays the same, they keep the old zone. And because “no such name” is remembered too, some people wait up to 300 seconds more.',
  },
  {
    role: 'security', title: 'A long night at the door', report: 'The backup server had thousands of failed logins overnight.',
    find: 'Which line worries you most?',
    screen: ['$ grep sshd /var/log/auth.log | tail -6', '03:12:07 Failed password for root from 198.51.100.23 port 50112', '03:12:09 Failed password for admin from 198.51.100.23 port 50118', '03:12:11 Failed password for backup from 198.51.100.23 port 50121', '03:12:14 Accepted password for backup from 198.51.100.23 port 50127', '03:15:00 Accepted publickey for deploy from 10.0.4.8 port 41822'],
    cause: 4, hint: 'Failed attempts are noise. Look for the one that did not fail.',
    ask: 'What comes first?', fixes: ['Cut the session, lock the account, keep the logs and check what it did', 'Block that address and carry on', 'Delete the log, so nobody sees it'],
    why: 'Someone guessed the password of “backup”. Blocking one address does not put them out. Afterwards: keys instead of passwords, and a limit on attempts.',
  },
  {
    role: 'security', title: 'The open database', report: 'A scan from outside reaches the database at 10.0.5.20. Rule 3 was meant to stop that.',
    find: 'Which rule lets it through? The first match wins.',
    screen: ['$ show firewall rules', '1  allow  tcp  any  ->  10.0.5.10    443', '2  allow  any  any  ->  10.0.5.0/24  any', '3  deny   tcp  any  ->  10.0.5.20    5432', '4  deny   any  any  ->  any          any'],
    cause: 2, hint: 'Read from the top, as the firewall does. Where does 10.0.5.20 match first?',
    ask: 'What is the best change?', fixes: ['Remove rule 2, and allow only the app server to reach port 5432', 'Move rule 3 to the bottom', 'Add a second deny rule after rule 4'],
    why: 'Rule 2 opens the whole subnet, and nothing after it is ever read for those addresses. Give each service only what it needs. The last rule already refuses the rest.',
  },
  {
    role: 'security', title: 'A search that says too much', report: 'In code review: someone found that a strange station name shows every pass in the database.',
    find: 'Which line is the hole?',
    screen: ['# passes.py', 'def find_passes(db, station):', '    if len(station) > 40:', '        return []', '    query = f"SELECT * FROM passes WHERE station = \'{station}\'"', '    return db.execute(query).fetchall()'],
    cause: 4, hint: 'Where do a visitor’s words become part of a command?',
    ask: 'How do you close it?', fixes: ['Use a placeholder: WHERE station = ?, and hand over the value apart', 'Allow only 20 letters instead of 40', 'Remove the quotes from the text by hand'],
    why: 'With a placeholder the database never reads the words as SQL, whatever they are. Shorter limits and hand-made filters always miss something.',
  },
  {
    role: 'security', title: 'The key in the open', report: 'A stranger wrote kindly: “Your satellite key is in your public repository.”',
    find: 'Where did it get in?',
    screen: ['$ git log --stat -1', 'Add the pass planner', ' README.md        | 12 ++++++++++++', ' src/planner.ts   | 88 ++++++++++++++++++++++++++', ' .env             |  3 +++', ' package.json     |  2 +-'],
    cause: 4, hint: 'One of these files should never leave your computer.',
    ask: 'What comes first?', fixes: ['Revoke the key and make a new one', 'Delete the file in a new commit', 'Make the repository private'],
    why: 'It may have been copied within minutes, and every old commit still has it. Only a revoked key is harmless. Then ignore .env, and let a scan check every push.',
  },
  {
    role: 'devops', title: 'The pod that keeps falling', report: 'The telemetry service restarts every few minutes.',
    find: 'Which line says why?',
    screen: ['$ kubectl describe pod telemetry-6d4f', 'State:          Waiting', '  Reason:       CrashLoopBackOff', 'Last State:     Terminated', '  Reason:       OOMKilled', '  Exit Code:    137', 'Restart Count:  14', 'Limits:         cpu 500m, memory 128Mi'],
    cause: 4, hint: 'CrashLoopBackOff only says that it keeps falling. What ended it the last time?',
    ask: 'What do you do?', fixes: ['Measure its memory, set a limit that fits, and look for a leak', 'Give it more CPU', 'Run three copies of it'],
    why: 'It went over 128 MiB and the kernel ended it: 137 is 128 + 9, the number of SIGKILL. More copies with the same limit would all fall the same way.',
  },
  {
    role: 'devops', title: 'No space left', report: 'The database refuses to write. It was fine yesterday.',
    find: 'What filled the disk?',
    screen: ['$ df -h /var', '/dev/sda3   60G   60G    0  100%  /var', '$ du -sh /var/* /var/log/* | sort -h | tail -4', '1.2G   /var/cache', '9.8G   /var/lib/postgresql', '47G    /var/log/telemetry-debug.log', '48G    /var/log'],
    cause: 5, hint: 'Look for a single file, not for the folder around it.',
    ask: 'What keeps it from coming back?', fixes: ['Rotate the logs, turn debug off, and warn at 80 % full', 'Restart the server every night', 'Delete old database files'],
    why: 'Someone left debug logging on. When you empty a file that is still open, truncate it. If you delete it, the space only comes back once the program closes it.',
  },
  {
    role: 'devops', title: '502 after the deploy', report: 'The new version is running, but visitors only see “Bad gateway”.',
    find: 'Which line does not fit the others?',
    screen: ['$ kubectl logs deploy/planner | tail -1', 'planner 2.4.0 listening on :8080', '$ kubectl get svc planner -o yaml', 'selector:   { app: planner }', 'port:       80', 'targetPort: 3000', '$ kubectl get pods -l app=planner', 'planner-7c9b   1/1   Running   0   6m'],
    cause: 5, hint: 'Where does the service knock, and where does the program listen?',
    ask: 'What is the fix?', fixes: ['Set targetPort to 8080', 'Set port to 8080', 'Roll out the same version again'],
    why: 'port is what others call. targetPort is where the container listens. A readiness probe on 8080, and a name for the port instead of a number, would keep them together.',
  },
  {
    role: 'devops', title: 'The lock is out of date', report: 'It is 24 December. Every browser warns that the site is not safe.',
    find: 'Why was the certificate not renewed?',
    screen: ['$ openssl x509 -noout -dates -in site.pem', 'notBefore=Sep 25 06:00:00 2026 GMT', 'notAfter=Dec 24 06:00:00 2026 GMT', '$ systemctl status certbot.timer', 'Loaded: loaded (/lib/systemd/system/certbot.timer; disabled)', 'Active: inactive (dead)', '$ df -h / | tail -1', '/dev/sda1   40G   12G   26G   32%  /'],
    cause: 5, hint: 'The dates show what happened. What should have run by itself?',
    ask: 'What do you do?', fixes: ['Renew it, turn the timer on, and warn two weeks before the end', 'Tell visitors to ignore the warning', 'Set the server’s clock back'],
    why: 'These certificates live for 90 days and count on a timer. A warning from outside the server catches the day when that timer is off.',
  },
];

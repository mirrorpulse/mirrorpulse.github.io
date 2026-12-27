import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
const repositories={mp:'MirrorPulse',adapter:'adapter-sdk',cfsharp:'cfsharp'}
const previous=process.env.PREVIOUS_SHA
assert.match(previous,/^[a-f0-9]{40}$/)
const updates=git('rev-list','--first-parent',previous+'..HEAD').split('\n').filter(Boolean)
for(const sha of updates){
  const paths=git('diff','--no-renames','--name-only',sha+'^',sha).split('\n')
  const docs=paths.find(p=>p.startsWith('content/'))
  if(!docs) continue
  const project=docs.split('/')[1]
  const repo=repositories[project]
  const dir='content/'+project
  assert(repo && paths.every(path=>path.startsWith(dir+'/')),'Documentation updates must be isolated')
  const subject=git('show','-s','--format=%s',sha)
  const restore=subject.match(/^Restore (mp|adapter|cfsharp) from ([0-9a-f]{40})$/)
  if(restore){
    assert.equal(restore[1],project)
    git('merge-base','--is-ancestor',restore[2],sha+'^')
    assert.equal(git('rev-parse',restore[2]+':'+dir),git('rev-parse',sha+':'+dir))
    continue
  }
  const source=ref=>JSON.parse(git('show',ref+':'+dir+'/manifest.json')).sourceCommit
  const current=source(sha)
  assert.match(current,/^[0-9a-f]{40}$/)
  if(!git('ls-tree',sha+'^',dir))continue
  const old=source(sha+'^')
  assert.match(old,/^[0-9a-f]{40}$/)
  if(old===current)continue
  const response=await fetch('https://api.github.com/repos/mirrorpulse/'+repo+'/compare/'+old+'...'+current+'?per_page=1',{
    headers:process.env.GH_TOKEN?{Authorization:'Bearer '+process.env.GH_TOKEN}:{}
  })
  assert(response.ok,'Cannot verify documentation ancestry '+response.status)
  assert.equal((await response.json()).status,'ahead','Stale documentation update')
}

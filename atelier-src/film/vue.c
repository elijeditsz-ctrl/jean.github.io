// vue.c — film à partir de quelques images clés avec profondeur : la caméra se déplace vraiment entre elles.
// gcc -O3 -march=native -ffast-math vue.c -lm -o vue ; ./vue L H plan.txt > images rgb24
// plan.txt : une ligne par plan : nbImages p0(3) t0(3) p1(3) t1(3) fov nbClés  puis nbClés lignes : u fichier.rgb fichier.d16
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <float.h>
#include <stdint.h>
typedef struct{float p[3],r[3],u[3],f[3];}Cam;
static int W,H;static float TA,AS;
static void cam(Cam*c,const float*p,const float*t){float f[3],r[3],l;for(int i=0;i<3;i++){c->p[i]=p[i];f[i]=t[i]-p[i];}l=sqrtf(f[0]*f[0]+f[1]*f[1]+f[2]*f[2]);for(int i=0;i<3;i++)f[i]/=l;r[0]=-f[2];r[1]=0;r[2]=f[0];l=sqrtf(r[0]*r[0]+r[2]*r[2]);r[0]/=l;r[2]/=l;memcpy(c->f,f,12);memcpy(c->r,r,12);c->u[0]=r[1]*f[2]-r[2]*f[1];c->u[1]=r[2]*f[0]-r[0]*f[2];c->u[2]=r[0]*f[1]-r[1]*f[0];}
typedef struct{uint8_t*c;float*d;Cam cam;float u;}Key;
static float *TX,*TY,*TZ;
static void warp(const Key*k,const Cam*o,float*zb,float*acc,float*ws){int n=W*H;for(int i=0;i<n;i++)zb[i]=FLT_MAX;memset(acc,0,sizeof(float)*3*n);memset(ws,0,sizeof(float)*n);
  float D[3],T[3];for(int i=0;i<3;i++)D[i]=k->cam.p[i]-o->p[i];
  #define DOT(a,b) (a[0]*b[0]+a[1]*b[1]+a[2]*b[2])
  T[0]=DOT(D,o->r);T[1]=DOT(D,o->u);T[2]=DOT(D,o->f);float M[3][3];const float*OA[3]={o->r,o->u,o->f};const float*KA[3]={k->cam.r,k->cam.u,k->cam.f};for(int a=0;a<3;a++)for(int b=0;b<3;b++)M[a][b]=DOT(OA[a],KA[b]);
  float sx=W*.5f/(TA*AS),sy=H*.5f/TA;
  for(int j=0;j<H;j++){float py=(1-2*(j+.5f)/H)*TA;for(int i=0;i<W;i++){int q=j*W+i;float d=k->d[q],px=(2*(i+.5f)/W-1)*TA*AS;float x=d*(M[0][0]*px+M[0][1]*py+M[0][2])+T[0],y=d*(M[1][0]*px+M[1][1]*py+M[1][2])+T[1],z=d*(M[2][0]*px+M[2][1]*py+M[2][2])+T[2];if(z<.2f){TZ[q]=-1;continue;}float iz=1/z;TX[q]=W*.5f+x*iz*sx-.5f;TY[q]=H*.5f-y*iz*sy-.5f;TZ[q]=z;}}
  for(int q=0;q<n;q++){float z=TZ[q];if(z<0)continue;float x=TX[q],y=TY[q];if(!(x>-1&&y>-1&&x<W&&y<H))continue;int ix=(int)floorf(x),iy=(int)floorf(y);float fx=x-ix,fy=y-iy;for(int b=0;b<2;b++)for(int a=0;a<2;a++){int X=ix+a,Y=iy+b;if(X<0||Y<0||X>=W||Y>=H)continue;float w=(a?fx:1-fx)*(b?fy:1-fy);if(w<.12f)continue;float*p=&zb[Y*W+X];if(z<*p)*p=z;}}
  for(int q=0;q<n;q++){float z=TZ[q];if(z<0)continue;float x=TX[q],y=TY[q];if(!(x>-1&&y>-1&&x<W&&y<H))continue;int ix=(int)floorf(x),iy=(int)floorf(y);float fx=x-ix,fy=y-iy;const uint8_t*c=k->c+q*3;for(int b=0;b<2;b++)for(int a=0;a<2;a++){int X=ix+a,Y=iy+b;if(X<0||Y<0||X>=W||Y>=H)continue;int t=Y*W+X;if(z>zb[t]*1.02f+.06f)continue;float w=(a?fx:1-fx)*(b?fy:1-fy)+1e-4f;acc[t*3]+=w*c[0];acc[t*3+1]+=w*c[1];acc[t*3+2]+=w*c[2];ws[t]+=w;}}}
static void boucher(float*c,float*w,int L,int A){if(L<3||A<3)return;int n=L*A,l=(L+1)/2,a=(A+1)/2,v=0;for(int i=0;i<n;i++)if(w[i]<=0){v=1;break;}if(!v)return;float*C=calloc(l*a*3,4),*P=calloc(l*a,4);for(int y=0;y<A;y++)for(int x=0;x<L;x++){int i=y*L+x;if(w[i]<=0)continue;int q=(y/2)*l+x/2;for(int k=0;k<3;k++)C[q*3+k]+=c[i*3+k];P[q]+=1;}for(int q=0;q<l*a;q++)if(P[q]>0){for(int k=0;k<3;k++)C[q*3+k]/=P[q];P[q]=1;}boucher(C,P,l,a);
  for(int y=0;y<A;y++)for(int x=0;x<L;x++){int i=y*L+x;if(w[i]>0)continue;float X=(x+.5f)/2-.5f,Y=(y+.5f)/2-.5f;int x0=(int)floorf(X),y0=(int)floorf(Y);float fx=X-x0,fy=Y-y0,s=0,o[3]={0,0,0};for(int b=0;b<2;b++)for(int g=0;g<2;g++){int xx=x0+g,yy=y0+b;if(xx<0||yy<0||xx>=l||yy>=a)continue;float q=(g?fx:1-fx)*(b?fy:1-fy);if(P[yy*l+xx]<=0)continue;s+=q;for(int k=0;k<3;k++)o[k]+=q*C[(yy*l+xx)*3+k];}if(s>0){for(int k=0;k<3;k++)c[i*3+k]=o[k]/s;w[i]=.01f;}}free(C);free(P);}
static void lire(Key*k,const char*fc,const char*fd,int n){k->c=malloc(n*3);k->d=malloc(n*4);uint16_t*b=malloc(n*2);FILE*f=fopen(fc,"rb");if(!f||fread(k->c,3,n,f)!=(size_t)n){fprintf(stderr,"image absente %s\n",fc);exit(1);}fclose(f);f=fopen(fd,"rb");if(!f||fread(b,2,n,f)!=(size_t)n){fprintf(stderr,"profondeur absente %s\n",fd);exit(1);}fclose(f);for(int i=0;i<n;i++)k->d[i]=b[i]>=65500?60000.f:.3f*powf(1e5f,b[i]/65535.f);free(b);}
int main(int ac,char**av){W=atoi(av[1]);H=atoi(av[2]);FILE*pl=fopen(av[3],"r");int n=W*H;AS=(float)W/H;TX=malloc(4*n);TY=malloc(4*n);TZ=malloc(4*n);float*zA=malloc(4*n),*zB=malloc(4*n),*cA=malloc(12*n),*cB=malloc(12*n),*wA=malloc(4*n),*wB=malloc(4*n),*o=malloc(12*n),*w=malloc(4*n);uint8_t*out=malloc(3*n);int N,nk;float p0[3],t0[3],p1[3],t1[3],fov;
  while(fscanf(pl,"%d %f %f %f %f %f %f %f %f %f %f %f %f %f %d",&N,p0,p0+1,p0+2,t0,t0+1,t0+2,p1,p1+1,p1+2,t1,t1+1,t1+2,&fov,&nk)==15){TA=tanf(fov*(float)M_PI/360);Key K[40];for(int i=0;i<nk;i++){char a[300],b[300];if(fscanf(pl,"%f %299s %299s",&K[i].u,a,b)!=3)return 1;lire(&K[i],a,b,n);float p[3],t[3];for(int q=0;q<3;q++){p[q]=p0[q]+(p1[q]-p0[q])*K[i].u;t[q]=t0[q]+(t1[q]-t0[q])*K[i].u;}cam(&K[i].cam,p,t);}
    for(int f=0;f<N;f++){float s=N>1?(float)f/(N-1):0,u=.88f*s+.12f*s*s*(3-2*s);int a=0;while(a<nk-2&&u>K[a+1].u)a++;float v=(u-K[a].u)/(K[a+1].u-K[a].u);v=v<0?0:v>1?1:v;float p[3],t[3];for(int q=0;q<3;q++){p[q]=p0[q]+(p1[q]-p0[q])*u;t[q]=t0[q]+(t1[q]-t0[q])*u;}Cam c;cam(&c,p,t);warp(&K[a],&c,zA,cA,wA);warp(&K[a+1],&c,zB,cB,wB);float m=v*v*(3-2*v);
      for(int i=0;i<n;i++){float a1=wA[i]>.16f?fminf(1,wA[i]):0,b1=wB[i]>.16f?fminf(1,wB[i]):0;if(a1>0&&b1>0){if(zA[i]<zB[i]*.965f-.05f){if(a1>.45f)b1*=.04f;}else if(zB[i]<zA[i]*.965f-.05f){if(b1>.45f)a1*=.04f;}}a1*=(1-m)+.002f;b1*=m+.002f;float S=a1+b1;if(S<=0){w[i]=0;o[i*3]=o[i*3+1]=o[i*3+2]=0;continue;}w[i]=1;for(int q=0;q<3;q++)o[i*3+q]=(a1>0?a1*cA[i*3+q]/wA[i]:0)/S+(b1>0?b1*cB[i*3+q]/wB[i]:0)/S;}
      boucher(o,w,W,H);for(int i=0;i<n*3;i++){float x=o[i]+.5f;out[i]=x<0?0:x>255?255:(uint8_t)x;}fwrite(out,3,n,stdout);}
    for(int i=0;i<nk;i++){free(K[i].c);free(K[i].d);}}return 0;}

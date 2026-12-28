#pragma once
#include <cmath>
#include <algorithm>
struct alignas(16) simd_float3{
 float x,y,z;
 constexpr simd_float3(float a=0):x(a),y(a),z(a){}
 constexpr simd_float3(float a,float b,float c):x(a),y(b),z(c){}
 float& operator[](int i){return i==0?x:i==1?y:z;}
 simd_float3& operator+=(simd_float3 v){x+=v.x;y+=v.y;z+=v.z;return *this;}
};
struct alignas(16) simd_float4 {float x,y,z,w;};
using F=simd_float3;
inline F operator+(F a,F b){return {a.x+b.x,a.y+b.y,a.z+b.z};}
inline F operator-(F a,F b){return {a.x-b.x,a.y-b.y,a.z-b.z};}
inline F operator-(F a){return F(0)-a;}
inline F operator*(F a,F b){return {a.x*b.x,a.y*b.y,a.z*b.z};}
inline F operator/(F a,F b){return {a.x/b.x,a.y/b.y,a.z/b.z};}
inline float simd_dot(F a,F b){return a.x*b.x+a.y*b.y+a.z*b.z;}
inline float simd_length(F a){return std::sqrt(simd_dot(a,a));}
inline F simd_cross(F a,F b){return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
inline float simd_reduce_min(F a){return std::min({a.x,a.y,a.z});}
inline F simd_max(F a,F b){return {std::max(a.x,b.x),std::max(a.y,b.y),std::max(a.z,b.z)};}
inline F simd_min(F a,F b){return {std::min(a.x,b.x),std::min(a.y,b.y),std::min(a.z,b.z)};}
